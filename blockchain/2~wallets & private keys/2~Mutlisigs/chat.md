# Multisigs

**Multisigs (multi-signature wallets)** are accounts that require **multiple approvals (signatures)** from different wallets before an action is executed (swapping one token for another)

## What a multisig does

A Solana multisig lets you:

- Store SOL or tokens
- Define **N signers**
- Require **M approvals** (e.g. 3-of-5) to:
    - Send funds
    - Execute transactions
    - Change authority or settings

So if it’s a **2-of-3 multisig**, any 2 of the 3 approved wallets must sign for the transaction to go through.

## Why people use multisigs

Multisigs are mostly about **security and governance**:

- 🔐 **Security** – no single private key compromise drains the wallet
- 👥 **Team control** – DAOs, startups, treasury management
- 🧾 **Checks & balances** – one person proposes, others approve
- 🏦 **Treasuries** – common in protocols and NFT projects

## How multisigs work on Solana (important detail)

In solana, multisigs are implemented via **on-chain programs** like:

- **Squads -** https://squads.xyz/
- **Realms -** https://github.com/solana-labs/governance-ui (open source)

These programs:

1. Hold authority over funds
2. Track proposals
3. Collect signatures
4. Execute transactions once threshold is met