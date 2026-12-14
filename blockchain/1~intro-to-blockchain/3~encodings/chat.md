# Step 0: Problem kya hai?

Computer ko letters nahi pata, sirf numbers pata hain. **Encoding = likhne ka niyam.**

Jaise paanch ko `5`, `V` ya `|||||` likh sakte ho. Cheez wahi, likhne ka tarika alag.

---

## 1. ASCII: Letter → Number

Ek fixed list hai:

| Letter | Number |
|:---:|:---:|
| A | 65 |
| a | 97 |
| H | 72 |
| i | 105 |

To `"Hi"` = `72, 105`. Har number 1 byte hai.

---

## 2. Binary: Number → 0/1

Computer andar aise rakhta hai:

```text
72  →  01001000
105 →  01101001
```

Insaan ke liye ye padhna mushkil hai, isliye neeche wale tarike bane.

---

## 3. Hex: Binary ka short form

8 bits ko 4-4 mein todo. Har tukda = 1 character (`0-9`, phir `A=10` se `F=15`).

```text
0100 1000  →  4 8
0110 1001  →  6 9
```

**"Hi" = `4869`**

---

## 4. Base64: Aur bhi chhota

Ab 6-6 mein todo:

```text
010010 | 000110 | 100100
   18       6       36
    S       G        k
```

Aakhri tukde mein 2 bits kam the, to `00` joda aur end mein `=` laga diya.

**"Hi" = `SGk=`**

> `=` bits se nahi aata. Wo sirf khaali jagah bharne ke liye hai. Meri pichhli line se laga hoga ki `00` aur `=` judey hain, par ye do alag kaam hain.

**Rule:** Base64 ka output hamesha 4-4 characters ke group mein hota hai.

### "Hi" mein:

16 bits → `010010 | 000110 | 1001__`

```text
                         ↑
              2 bits kam, to 00 joda
                    ↓
                  100100
```

Isse bane 3 characters: `S G k`

Group 4 ka chahiye, to 1 jagah khaali bachi. Wahan `=` laga diya:

```text
S G k =
```


# Encoding: Bits aur Bytes

> **1 byte = 8 bits** (hamesha)

| Encoding   | 1 character mein kitna data | `"Hi"` (2 bytes)             |
| :--------- | :-------------------------- | :--------------------------- |
| **Binary** | 1 bit                       | `01001000 01101001` (16 characters) |
| **Hex**    | 4 bits                      | `4869` (4 characters)        |
| **Base58** | ~5.86 bits                  | `6Wc` (3 characters)         |
| **Base64** | 6 bits                      | `SGk=` (3 + 1 padding)       |
| **ASCII**  | 7 bits (store 1 byte mein)  | `Hi` (2 characters)          |
| **UTF-8**  | 1 se 4 bytes per character  | `Hi` (2 bytes)               |