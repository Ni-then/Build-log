# BIP-32, BIP-39 & HD Wallets

## BIP-32 and BIP-39

- **BIP-32:** HD wallets
- **BIP-39:** List of words

### Problem (BIP-32 se pehle)

Har wallet ki alag private key yaad ya store karni padti thi. Ek bhi kho gayi toh wo wallet aur uske crypto hamesha ke liye gaye.

### BIP-32 (HD wallets)

Ek seed banta hai, aur us seed se naye wallets (public + private key) derive hote hain. Ab har wallet ki key yaad rakhne ki zaroorat nahi.

### Phir bhi problem

Seed khud bahut lamba aur yaad rakhna mushkil hai.

### BIP-39 (mnemonic)

Seed ki jagah 12 words yaad rakho. Ye 12 words PBKDF2 function se pass hote hain aur 512-bit seed ban jaata hai.

### Flow

```mermaid
flowchart TD
    A["12 words (Mnemonic)"] --> B["PBKDF2 function"]
    B --> C["512-bit Seed"]
    C --> D["Master Key"]
    D --> E["Child Keys"]
    E --> F["Wallets (Public + Private Keys)"]
```

**12 words → seed → master key → child keys (wallets)**

### Derivation path (BIP-44)

```text
m / 44' / coin_type' / account' / change / address_index
```

- Solana first wallet: `m/44'/501'/0'`
- Solana second wallet: `m/44'/501'/1'`
- ETH first wallet: `m/44'/60'/0'/0/0`
- ETH second wallet: `m/44'/60'/0'/0/1`

> **Note:** from mnemonic , we can derive the wallets (private and public keys) but from the wallets we cannot derive the mnemonic

---

## Derivation path gehrai mein

```text
m / 44' / 501' / 0' / 0'
│    │      │     │    │
│    │      │     │    └─ change / address_index
│    │      │     └────── account
│    │      └──────────── coin type
│    └─────────────────── purpose (BIP-44)
└──────────────────────── master key
```

Ye folder path jaisa hai. Har `/` ke baad ek level neeche jaate ho.

### Har level ka matlab

| Level | Matlab | Example |
|---|---|---|
| `m` | Master key (seed se bani) | sabki jad |
| `44'` | Purpose: BIP-44 ka standard follow ho raha hai | hamesha 44 |
| `coin_type'` | Kaunsi coin (SLIP-44 list) | BTC = 0, ETH = 60, SOL = 501 |
| `account'` | Alag "bucket" | personal, business |
| `change` | 0 = receive address, 1 = change address | Bitcoin mein kaam aata hai |
| `address_index` | Us bucket ka kitne number ka wallet | 0, 1, 2... |

---

## Interview Q1: Solana, BTC, ETH ka balance kahan store hota hai?

**Simple answer:** Blockchain pe, wallet ke andar nahi.

Samjho aise:

- Wallet = tumhari jeb (pocket) — usme sirf chabi (private key) hoti hai.
- Balance = bank ke register (blockchain) mein likha hota hai, jeb mein nahi.

### Technically

| Chain | Balance kahan |
|---|---|
| BTC | UTXO set (unspent transaction outputs) — blockchain pe |
| ETH | Account state (wei mein) — blockchain pe |
| Solana | Account state (lamports mein) — blockchain pe |

### Wallet kya karta hai?

Wallet (MetaMask, Phantom, Backpack) sirf:

1. Keys manage karta hai (private key se sign karta hai)
2. Blockchain se poochhta hai (RPC node ke through): "Is address ka balance kya hai?"

Wallet khud balance store nahi karta — wo har baar blockchain se fetch karta hai.

### Interview mein aise bolo

> "Balance on-chain state mein store hota hai — BTC mein UTXO set, ETH/Solana mein account state. Wallet sirf keys rakhta hai aur RPC ke through balance query karta hai."

### Balance lookup flowchart

```mermaid
flowchart TD
    A["Wallet"] --> B["Keys manage karta hai"]
    A --> C["RPC node ko request bhejta hai"]
    C --> D["Blockchain"]
    D --> E["Address ka on-chain balance"]
    E --> F["Wallet balance display karta hai"]
```

---

## Q2: Backpack kaise jaanta hai ki user ke kitne wallets hain?

**Simple answer:** Backpack guess karta hai — derive karke ek-ek check karta hai.

### Step-by-step

1. User 12 words (mnemonic) enter karta hai.
2. Backpack seed banata hai.
3. Backpack multiple paths derive karta hai:
   - `m/44'/501'/0'`
   - `m/44'/501'/1'`
   - `m/44'/501'/2'`
   - `m/44'/501'/3'` ... aur aage
4. Har derived address ke liye blockchain se poochhta hai: "Is address pe koi balance ya transaction hai?"
5. Jitne addresses pe activity milti hai, unhe existing wallets maan ke UI mein dikha deta hai.
6. Jahan activity nahi milti, wo addresses chhod deta hai (usually 20 consecutive empty addresses ke baad ruk jaata hai — isse gap limit kehte hain).

### Wallet discovery flowchart

```mermaid
flowchart TD
    A["User enters 12 words"] --> B["Backpack seed banata hai"]
    B --> C["Derivation paths se addresses derive karta hai"]
    C --> D["Har address ka balance / transaction check"]
    D --> E{"Activity mili?"}
    E -- "Haan" --> F["Wallet UI mein dikha do"]
    E -- "Nahi" --> G["Empty address count badhao"]
    F --> H["Agla derivation path check karo"]
    G --> I{"20 consecutive empty addresses?"}
    I -- "Nahi" --> H
    I -- "Haan" --> J["Discovery stop"]
    H --> D
```
