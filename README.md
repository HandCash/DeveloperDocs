# HandCash Developer Documentation

Mintlify documentation site for building on the HandCash BRC wallet (HandCash Desktop and Mobile over BRC-100), published at [docs.handcash.io](https://docs.handcash.io).

## Documentation Sections

- **Get Started** (`introduction.mdx`, `brc-wallet/overview.mdx`, `getting-started.mdx`, `feature-map.mdx`) — What the BRC wallet is, quick start, and Connect migration map.
- **Payments & Assets (Beta)** (`payments`, `multi-coin`, `swaps`, `tokens`, `handles`, `fee-payer`) — BSV payments, multi-coin, Arc USD, swaps, unified tokens & collectibles (BNT, IPT, 1Sat), multi-issuer IPT handles, and app-sponsored fee patterns.
- **Identity & Security** (`identity-proof`, `signing`, `permissions`, `developer-keys`) — BRC-138 identity proofs, signing/encryption, origins, scoped permissions, and isolated server developer keys.
- **Reference & Examples** (`interactions`, `local-bridge`, `examples`) — Complete method/permission map, loopback transport, and downloadable demos.

Old Connect, Wallet API, and Payment Request URLs redirect to the BRC wallet overview (see `redirects` in `mint.json`).

## Checks

Validate navigation, frontmatter, internal links, and assets before committing:

```bash
npm run check
```

## Local Preview

Install the [Mintlify CLI](https://www.npmjs.com/package/mintlify):

```bash
npm i -g mintlify
```

Run the local preview server from the repository root (where `mint.json` lives):

```bash
mintlify dev
```

### Troubleshooting

- If `mintlify dev` fails to start, run `mintlify install` to refresh dependencies.
- If a page returns 404, confirm the page path is listed in `mint.json` without the `.mdx` extension.
