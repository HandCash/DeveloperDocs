# HandCash Developer Documentation

Mintlify documentation site for HandCash developer products, published at [docs.handcash.io](https://docs.handcash.io).

## Documentation Sections

- **Get Started** (`introduction.mdx`, `developer-dashboard.mdx`) — Product selection matrix, industry comparisons, and dashboard setup.
- **BRC Wallet (Beta)** (`brc-wallet/`) — Self-custodial BRC-100 Desktop & Mobile wallet bridge: auth, BSV payments, multi-coin, swaps, Arc USD, 1Sat collectables, BNT and IPT, handles, BRC-138 identity proofs, and permissions. App-sponsored fees are not available.
- **v3 SDK & Connect** (`v3/`) — `@handcash/sdk` 1.0.2 server-side Connect methods: profile, permissions, balances, pay, payment details, and item inventory. Item creation and account creation use REST.
- **v2 Legacy Fallbacks** (`v2/handcash-connect/`) — `@handcash/handcash-connect` methods not yet ported to `@handcash/sdk` (item transfers, locking, burning, collections, friends).
- **API / Payment Requests** (`handcash-pay/`) — Hosted checkout links, QR codes, and payment completion webhooks via `/v3/paymentRequests`.
- **Wallet API / WaaS** (`wallet-api/`) — Whitelabel embedded wallets via REST `/v1/waas/*`, request signing, custom paymail domains, and fiat/crypto on-ramps.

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
