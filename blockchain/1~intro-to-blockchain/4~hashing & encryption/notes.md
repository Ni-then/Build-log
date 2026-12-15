#  Hashing vs Encryption

##  Hashing

**Hashing : one way function**

- Same input, same hash
- Ek letter badla, poora hash badla
- Size fixed: 1 letter ho ya poori movie, SHA-256 hamesha 32 bytes

##  Encyption

**Encyption : two way function**

**Asymetic enc :** encrypt (public key) and decrypt (private key)

---

##  Reversible?

| | | |
| :-- | :-- | :-- |
| Hashing reversible? | Reversible ❌ | Irreversible ✅ |
| Encryption reversible? | Non-reversible ❌ | Reversible (with key) ✅ |

---

##  SHA-256 blockchain mein isliye use hota hai kyunki:

- Collision-resistant hai (koi do blocks same hash nahi de sakte)
- Fixed size output
- Fast to compute but infeasible to reverse

Bitcoin mein PoW mining, block hashing, Merkle trees — sab SHA-256 pe based hai

---

## MD5 vs SHA-256

**MD5 = 128 bits, SHA-256 = 256 bits.**
(Hex: MD5 = 32 chars, SHA-256 = 64 chars — yeh tumhe pata tha Q1 se.)

**Q4: Correct** — MD5 weak/broken hai, collisions easy hain.
(Ek aur reason: collisions generate karna easy hai — do different inputs same hash de sakte hain.)