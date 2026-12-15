# Problems with Current Approach

Bitcoin network ke common sawal aur unke jawab.

## Contents

1. [Kya miner mere paise kisi aur ko bhej sakta hai?](#1-kya-miner-mere-paise-kisi-aur-ko-bhej-sakta-hai)
2. [Transaction kis miner ko bhejun?](#2-transaction-kis-miner-ko-bhejun)
3. [Agar miner meri transaction block mein na daale?](#3-agar-miner-meri-transaction-block-mein-na-daale)
4. [Koi miner kyun banega? Usse kya milta hai?](#4-koi-miner-kyun-banega-usse-kya-milta-hai)
5. [Sab miner kyun nahi ban jaate?](#5-sab-miner-kyun-nahi-ban-jaate-main-har-minute-block-bana-lunga)
6. [Do miners ne ek saath block bana diya to?](#6-do-miners-ne-ek-saath-block-bana-diya-to)
7. [Kya koi transaction wapas (reverse) ho sakti hai?](#7-kya-koi-transaction-wapas-reverse-ho-sakti-hai)

---

## 1. Kya miner mere paise kisi aur ko bhej sakta hai?

**Nahi.** Transaction pe tumhari **private key ka signature** chahiye, wo sirf tumhare paas hai.

Miner nakli transaction banaye ("Nithen ne Miner ko 10 BTC diye") to signature match nahi hoga, aur baaki miners use **reject** kar denge.

```mermaid
flowchart LR
    M["Miner nakli transaction banata hai"] --> S{"Signature match?"}
    S -- "Nahi" --> R["Baaki miners reject kar dete hain"]
    S -- "Haan (sirf asli private key se)" --> OK["Transaction valid"]
```

---

## 2. Transaction kis miner ko bhejun?

Kisi ek ko nahi bhejna padta. Wallet apne jude nodes ko bhejta hai, wo aage bhejte hain, wo aage. Isse **gossip** kehte hain.

**Example:** ek ne ek ko bataya, usne do ko, unhone chaar ko. Kuch seconds mein poore network ko khabar.

```mermaid
flowchart TD
    W["Tumhara Wallet"] --> N1["Node 1"]
    W --> N2["Node 2"]
    N1 --> N3["Node 3"]
    N1 --> N4["Node 4"]
    N2 --> N5["Node 5"]
    N2 --> N6["Node 6"]
    N3 --> MN["Miner nodes"]
    N4 --> MN
    N5 --> MN
    N6 --> MN
```

---

## 3. Agar miner meri transaction block mein na daale?

Ho sakta hai. Miner ko jahan zyada paisa milta hai, wahi transaction pehle uthata hai.

**Solution: tip (fee).** Tum jitna zyada tip doge, utni jaldi tumhari transaction block mein aayegi.

**Example:** courier ke saath "urgent delivery" ke extra paise.

```mermaid
flowchart TD
    T["Transaction mempool mein"] --> F{"Tip kitna hai?"}
    F -- "Zyada tip" --> FAST["Miner pehle uthata hai, jaldi block mein"]
    F -- "Kam tip" --> SLOW["Wait karna padta hai"]
```

---

## 4. Koi miner kyun banega? Usse kya milta hai?

Miner ko **do cheezein** milti hain:

| | Kya hai | Kahan se aata hai |
| :-- | :-- | :-- |
| **Block reward** | Naye bane coins | Network khud deta hai. Abhi **3.125 BTC** per block |
| **Fees** | Block ki saari transactions ke tips | Users dete hain |

**Block reward ka halving:**

```
2009: 50 BTC → har 4 saal mein aadha → 25 → 12.5 → 6.25 → 3.125 (April 2024)
```

Naya Bitcoin isi tarah market mein aata hai. Miner block mein sabse upar ek transaction daalta hai: **"Network se mujhe 3.125 BTC."**

```mermaid
flowchart LR
    A["2009: 50 BTC"] --> B["25 BTC"] --> C["12.5 BTC"] --> D["6.25 BTC"] --> E["April 2024: 3.125 BTC"]
```

---

## 5. Sab miner kyun nahi ban jaate? Main har minute block bana lunga?

**Nahi bana sakte**, kyunki block banane ke liye **Proof of Work** karna padta hai (jo humne abhi padha).

**Example:** lottery jisme 100 log hain aur sabke paas ek jaisi power ki machine hai. Har baar sabka **1/100 chance** hai. Tum apne ek laptop se hazaaron servers se nahi jeet sakte.

Isliye **jyada power = jyada jeetne ka chance.**

**Nuksaan:** hazaaron machines **same problem** hal kar rahi hain, sirf ek jeetega, baaki ki bijli bekaar. Isliye log kehte hain ki crypto environment ke liye kharab hai.

---

## 6. Do miners ne ek saath block bana diya to?

### Situation

Chain mein abhi **Block 10** tak hai. Do miners, **Amit (Delhi)** aur **Bob (USA)**, ne lagbhag ek hi time pe Block 11 ka sahi nonce dhundh liya.

Dono ka Block 11 **alag** hai (alag transactions, alag reward address), par dono valid hain.

### Step 1: Dono apna block bhejte hain

- Amit ka block **A** Delhi ke paas ke nodes tak pehle pahunchta hai
- Bob ka block **B** USA ke nodes tak pehle pahunchta hai

```
Delhi wale nodes: "Pehle A aaya, A sahi hai, isi pe aage banayenge"
USA wale nodes:   "Pehle B aaya, B sahi hai, isi pe aage banayenge"
```

Har node **jo pehle valid block mile, use maan leta hai.**

```mermaid
flowchart LR
    AM["Amit ka block A"] --> DN["Delhi wale nodes"] --> DB["A pe aage banate hain"]
    BO["Bob ka block B"] --> UN["USA wale nodes"] --> UB["B pe aage banate hain"]
```

### Step 2: Ab do chains ban gayi

```
                ┌── A   (Delhi wale is pe kaam kar rahe hain)
Block 10 ──────┤
                └── B   (USA wale is pe kaam kar rahe hain)
```

Dono chains valid hain. Isi ko **fork** kehte hain.

```mermaid
flowchart LR
    B10["Block 10"] --> A["Block A (Delhi wale)"]
    B10 --> B["Block B (USA wale)"]
```

### Step 3: Aage kya hota hai?

Dono taraf ke miners **apne-apne block ke upar** Block 12 dhundhna shuru karte hain.

Maan lo Delhi wale pehle mil gaye:

```
Block 10 → A → Block 12   (lambi: 3 blocks)
Block 10 → B              (chhoti: 2 blocks)
```

```mermaid
flowchart LR
    B10["Block 10"] --> A["Block A"] --> B12["Block 12 (lambi chain)"]
    B10 --> B["Block B (chhoti chain)"]
```

### Step 4: Fork khatam

Delhi wala Block 12 sabko bheja jaata hai. USA wale nodes dekhte hain: "Ye chain **lambi** hai."

**Rule: sabse lambi chain sahi.** Isliye USA wale:

1. Apni chain (B) **chhod dete hain**
2. A wali chain pe aa jaate hain
3. Ab sab **ek hi chain** pe hain

```mermaid
flowchart TD
    S["Do chains: A-chain aur B-chain"] --> D["Delhi ko Block 12 mil gaya"]
    D --> L["A-chain lambi ho gayi"]
    L --> SW["USA wale B chhod kar A pe aate hain"]
    SW --> ONE["Sab ek hi chain pe"]
```

### Bob ke block B ka kya hua?

Wo **orphan** ho gaya (chain se bahar).

- Bob ka **block reward chala gaya** (usse kuch nahi mila)
- B ki transactions **mempool** (pending list) mein wapas aa jaati hain, aur aage ke block mein aa jaengi

### Doubt

**B ki transactions mempool (pending list) mein wapas aa jaati hain, aur aage ke block mein aa jaengi**

Phir maan lo jo txns hui thi Bob ke block mein, uska kya hoga phir? Ye kya next block mein chali jayegi (Block 12)?

### Answer

Haan, wo agle block mein aa jaati hain, par ek do baatein dhyan rakho.

**1. Zyadatar transactions pehle se A mein bhi hoti hain.**

Dono miners ke paas lagbhag **same pending list (mempool)** hoti hai, to Amit ke block A mein bhi wahi transactions hoti hain jo Bob ke block B mein.

```
Bob ke block B ki transactions:  T1, T2, T3, T4
Amit ke block A ki transactions: T1, T2, T3, T5

T1, T2, T3 → A mein already hain, koi dikkat nahi
T4        → sirf B mein thi, ab wapas mempool mein
```

Bas **T4 jaisi** transactions (jo sirf B mein thi) wapas pending hoti hain.

```mermaid
flowchart TD
    B["Orphan block B: T1, T2, T3, T4"] --> C{"Transaction A mein bhi hai?"}
    C -- "Haan: T1, T2, T3" --> OK["Koi dikkat nahi"]
    C -- "Nahi: T4" --> MP["Wapas mempool mein"]
    MP --> NB["Aage ke block mein aayegi"]
```

**2. Block 12 mein aana pakka nahi.**

Miner **zyada tip (fee)** wali transactions pehle uthata hai.

- Tip theek hai: Block 12 mein aa jaayegi
- Tip kam hai ya block bhara hua hai: Block 13, 14 ya baad mein

**Ek transaction galat ho jaaye to?**

Maan lo Bob ke B mein tumne Rahul ko 1 BTC bheje, aur A mein wo transaction nahi hai. Kuch der ke liye lagega ki paise **pending** hain (wapas nahi gaye, bas confirm nahi hue). Agle blocks mein wo transaction aa jaayegi.

**Special case:** agar tumne wahi paise **do jagah** kharch kar diye the (double spend), to ek transaction **reject** ho jaayegi.

**Bob ka block reward:** wo transaction B ke saath gayi, kyunki wo B ke andar hi thi. Bob ko kuch nahi milta.

---

## 7. Kya koi transaction wapas (reverse) ho sakti hai?

Sirf ek tarike se: koi **nayi chain (fork)** banaye jisme wo transaction na ho, aur wo chain **asli chain se lambi** ho jaaye.

Par block ka nonce **pichhle block ke hash** pe depend karta hai (jo humne pehle samjha), to hacker ko:

- Us block se aage ke **saare blocks** dobara mine karne padenge
- Aur saath mein **poore network se aage nikalna** padega

Ye tabhi mumkin hai jab uske paas **51% se zyada power** ho. Isliye purani transactions practically permanent hain.

```mermaid
flowchart TD
    H["Hacker transaction hatana chahta hai"] --> F["Nayi fork banata hai"]
    F --> R["Us block se aage ke saare blocks dobara mine karne padenge"]
    R --> O["Saath mein poore network se aage nikalna padega"]
    O --> P{"51% se zyada power?"}
    P -- "Nahi" --> X["Fail: transaction permanent rehti hai"]
    P -- "Haan" --> Y["Mumkin, par bahut mehnga"]
```