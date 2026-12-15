# How would you create a decentralized blockchain/currency?

1. Write a program (./bitcoin_miner.exe) that people can run on their machine to become `miners` of the network
2. Write code in the program that dictates how the currency is minted (new currency is created) and who gets the initial supply (developers, initial investors, airdrop)
3. Let anyone join the network/be a miner by running the program (bitcoin_miner.exe)
4. If people want to send BTC/receive BTC, they should create a `public private keypair`  (no username password like banks)
5. To send BTC from your wallet (your public key) to a different wallet, `sign a transaction/message` and send the transaction to one/many miners (btc-miner-india.100xdevs.com)
6. Miners bundle multiple transactions (lets say all txns that came in the last 10s) in a block. The block is transmitted by the miner to everyone else in the network. This creates a permanent record/ledger of all the blocks since the starting (genesis). 
7. A chain of these blocks is called the blockchain.

Latest blocks - https://blockstream.info/


# Proof of Work: Kyun Zaroori Hai?

## Sawal

**Hacker Genesis badle aur phir Block 1, 2, 3 ke saare hash dobara bana de to?**

---

## Example

- Ek blockchain mein total **20 blocks** hain
- Ek **hacker** aaya

---

## Bina Proof of Work ke

Hacker ne ye kiya:

1. Pehle **Genesis block** change kiya
2. Phir **Block 1** ka `prev_hash` change kiya
3. Aise karte-karte **last block tak** gaya

**Problem**
- Hacker ne **data bhi change kar diya**
- Aur **saare hash bhi match** kar diye
- Ab kisi ko **kuch pata nahi chalega**

---

## Isko rokne ke liye: Proof of Work

- Har miner ko block mine karne ke liye ek **mathematical problem solve** karni hogi
- Problem: **nonce find karna**
- Matlab aisa **hash find karna jo `0000` se start ho**

---

## Ab hacker kyun nahi chal paayega?

- Ab hacker **direct hash change nahi kar sakta**
- Har block ke liye nonce dhundhne mein **time lagega**
- Itni der mein us blockchain mein **naye blocks add ho jaayenge**
- Hacker **kabhi us end tak nahi pahunch paayega**

Is tarah hacker ko **easily roka ja sakta hai**