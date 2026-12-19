#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const mint = JSON.parse(fs.readFileSync(path.join(root, 'mint.json'), 'utf8'))

const errors = []
const navPages = []
for (const group of mint.navigation ?? []) {
  for (const page of group.pages ?? []) {
    if (typeof page === 'string') navPages.push(page)
  }
}

const navSet = new Set(navPages)
if (navSet.size !== navPages.length) {
  errors.push('Duplicate page entries found in mint.json navigation')
}

// 1. Every nav page exists and has valid frontmatter
for (const page of navPages) {
  const filePath = path.join(root, `${page}.mdx`)
  if (!fs.existsSync(filePath)) {
    errors.push(`Missing nav file: ${page}.mdx`)
    continue
  }
  const raw = fs.readFileSync(filePath, 'utf8')
  const fm = raw.match(/^---\n([\s\S]*?)\n---/)
  if (!fm) {
    errors.push(`Missing frontmatter: ${page}.mdx`)
  } else {
    if (!/^title:/m.test(fm[1])) errors.push(`Missing title in frontmatter: ${page}.mdx`)
    if (!/^description:/m.test(fm[1])) errors.push(`Missing description in frontmatter: ${page}.mdx`)
  }
}

// 2. No orphan .mdx files
function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, out)
    else out.push(path.relative(root, full).replace(/\\/g, '/'))
  }
  return out
}

const allFiles = walk(root)
for (const f of allFiles) {
  if (f.endsWith('.mdx')) {
    const slug = f.slice(0, -4)
    if (!navSet.has(slug)) {
      errors.push(`Orphan .mdx file not in mint.json: ${f}`)
    }
  }
}

// 3. Internal links and hrefs resolve, fences are balanced, and no internal BRC-CLOUD terms appear in prose
for (const page of navPages) {
  const filePath = path.join(root, `${page}.mdx`)
  if (!fs.existsSync(filePath)) continue
  const raw = fs.readFileSync(filePath, 'utf8')
  const fenceLines = raw.split('\n').filter((line) => line.startsWith('```'))
  if (fenceLines.length % 2 !== 0) {
    errors.push(`Unbalanced code fence in ${page}.mdx`)
  }
  if (raw.includes('BRC-CLOUD') || raw.includes('BRC Cloud')) {
    errors.push(`Internal term (BRC-CLOUD / BRC Cloud) found in ${page}.mdx`)
  }
}
const linkRe = /(?:\[[^\]]*\]\((\/[^)\s#]+)(?:#[^)\s]*)?\)|href="(\/[^"#]+)(?:#[^"]*)?")/g
for (const page of navPages) {
  const filePath = path.join(root, `${page}.mdx`)
  if (!fs.existsSync(filePath)) continue
  const raw = fs.readFileSync(filePath, 'utf8')
  // Strip fenced code blocks
  const stripped = raw.replace(/```[\s\S]*?```/g, '')
  for (const m of stripped.matchAll(linkRe)) {
    const target = (m[1] || m[2]).replace(/^\//, '')
    const isPage = navSet.has(target)
    const isFile = fs.existsSync(path.join(root, target))
    if (!isPage && !isFile) {
      errors.push(`Broken internal link in ${page}.mdx: /${target}`)
    }
  }
}

// 4. Logo and favicon assets referenced in mint.json exist
for (const asset of [mint.logo?.dark, mint.logo?.light, mint.favicon].filter(Boolean)) {
  const rel = asset.replace(/^\//, '')
  if (!fs.existsSync(path.join(root, rel))) {
    errors.push(`Missing mint.json asset: ${asset}`)
  }
}

// 5. No unused files in images/, logo/, downloads/
const corpus = [
  fs.readFileSync(path.join(root, 'mint.json'), 'utf8'),
  ...navPages.map((p) => fs.readFileSync(path.join(root, `${p}.mdx`), 'utf8'))
].join('\n')
for (const dir of ['images', 'logo', 'downloads']) {
  const fullDir = path.join(root, dir)
  if (!fs.existsSync(fullDir)) continue
  for (const f of walk(fullDir)) {
    if (!corpus.includes(f)) {
      errors.push(`Unused asset: ${f}`)
    }
  }
}

// 6. llms.txt exists and indexes every nav page
const llmsPath = path.join(root, 'llms.txt')
if (!fs.existsSync(llmsPath)) {
  errors.push('Missing llms.txt agent index at repository root')
} else {
  const llms = fs.readFileSync(llmsPath, 'utf8')
  for (const page of navPages) {
    if (!llms.includes(`/${page}.md`)) {
      errors.push(`llms.txt is missing page link: /${page}.md`)
    }
  }
}

if (errors.length > 0) {
  console.error(`Docs check failed with ${errors.length} issue(s):`)
  for (const err of errors) console.error(`  - ${err}`)
  process.exit(1)
}

console.log(`Docs check passed (${navPages.length} pages, 0 broken links, 0 orphans, 0 unused assets).`)
