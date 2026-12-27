# 1. Solana Accounts

**Solana par saara data "accounts" mein rehta hai.** Aapka wallet, smart contract, token, sab kuch ek account hai.

Ise ek bade **locker system** ki tarah socho. Har locker ka ek number hota hai (**address**), aur andar saamaan hota hai (**account**).

## Account ke andar kya hota hai?

| Field | Matlab |
|---|---|
| `lamports` | Balance (1 SOL = 1,000,000,000 lamports) |
| `data` | Store kiya hua data (max 10 MiB) |
| `owner` | Wo **program** jo is account ko control karta hai |
| `executable` | `true` ho to ye account ek program hai |
| `rent_epoch` | Purana field, ignore karo |

> **Important:** account ka data sirf uska owner program badal sakta hai. Aapke wallet ka owner **System Program** hai, aur aap private key se sign karke use control karte ho.

## Accounts ke types

- **Wallet account:** SOL rakhta hai, data khaali hota hai.
- **Program account:** smart contract ka code. Program apne andar user data nahi rakhta.
- **Data account:** app ka data, jaise score ya user profile.
- **Mint account:** token ki details, jaise total supply aur decimals.
- **Token account:** kis owner ke paas kitne tokens hain.
- **PDA:** aisa address jiski private key nahi hoti. Program hi uski taraf se "sign" karta hai.

## Rent kya hai?

Account banane ke liye thoda SOL **deposit** rakhna padta hai. Ye fee nahi hai, account close karne par wapas mil jaata hai. Jitna zyada data, utna zyada deposit.

---

# 2. Clusters (3 environments)

| Cluster | Kis liye | SOL |
|---|---|---|
| **Devnet** | Apni app banana aur test karna | Free, nakli |
| **Testnet** | Network upgrades aur validators ki testing | Free, nakli |
| **Mainnet** | Real users | Asli paisa |

Teeno alag duniya hain. Devnet ka SOL mainnet par nahi dikhega.

---

# 3. RPC Server

RPC server **waiter** jaisa hai aur validators **kitchen** jaise. Aap seedha kitchen mein nahi jaate, waiter ko order dete ho.

```text
Aap → RPC server → Solana network
```

- **Validators:** vote karte hain, blocks banate hain, network secure rakhte hain.
- **RPC server:** aapki request leta hai, jaise balance check karna ya transaction bhejna. Ye voting nahi karta.

Jab aap `solana balance` chalate ho, to CLI devnet RPC se poochta hai aur jawab aapko dikhata hai. Free public RPC par limit hoti hai, isliye real apps Helius ya QuickNode jaisi services use karti hain.

## Khud try karo

```bash
solana account $(solana address)
solana config get
```

---

# RPC seh kyu request krte hai hm direct bhe to blockchain pr req kr skte hai why we use RCP

**Kyunki "blockchain" koi ek jagah ya server nahi hai jise aap seedha call kar sako.** Ye hazaron computers (nodes) ka network hai. Data lene ya transaction bhejne ke liye kisi **node** se hi baat karni padti hai, aur jo node ye API deta hai, use RPC node kehte hain.

To "direct request" ka matlab bhi yahi hoga ki **aap apna khud ka node chalao**. Wo ho sakta hai, lekin:

- **Mehenga hardware:** bahut zyada RAM, powerful CPU, fast NVMe disks aur tez internet chahiye.
- **Sync aur maintenance:** node ko har waqt network ke saath updated rakhna padta hai aur software upgrade karna padta hai.
- **Kharcha:** mainnet node ka mahine ka bill kaafi bada hota hai.

Aur **validators ko seedha request kyu nahi?** Unka kaam vote karna aur blocks banana hai. Agar lakhon users unse balance poochne lagein, to network slow ho sakta hai. Isliye padhne wali requests ka load alag RPC nodes uthate hain.