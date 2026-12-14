# LLM tumhara prompt kaise "padhta" hai

**Example prompt:** "Virat uses a MRF"

```text
Text → Tokens → IDs → Embeddings + Position → Transformer layers → Probabilities → Next token → repeat
```

---

## 0. Prompt pack hota hai

Model ko sirf tumhara message nahi milta. System instructions, purani chat aur tumhara message **ek lambi sequence** bankar jaate hain, special tokens se alag kiye hue.

---

## 1. Tokenization

Text tukdon mein toot-ta hai:

```json
["Vir", "at", " uses", " a", " M", "RF"]
```

> Token poora word bhi ho sakta hai aur aadha bhi. (Ye split sirf example hai, har model ka tokenizer alag hota hai.)

---

## 2. Token IDs

Har token ko ek number milta hai: `[8321, 265, 5829, ...]`. Model text nahi, **numbers** dekhta hai.

---

## 3. Embeddings

Har ID ek lambi number list (vector) ban jaati hai, jaise `[0.21, -0.54, 0.88, ...]`. Milte-julte matlab wale words ke vectors aam taur pe **paas** hote hain, jaise "bat" aur "cricket".

---

## 4. Position

"Dog bites man" aur "Man bites dog" mein words same, matlab alag. Isliye **order ki information** jodi jaati hai.

---

## 5. Self-Attention (asli jaadu)

Har token poochta hai: **"Mujhe kis pehle wale token pe dhyaan dena chahiye?"**

Har token ke 3 vectors bante hain:

- **Query:** mujhe kya chahiye
- **Key:** mere paas kis type ki info hai
- **Value:** wo info khud

Query aur Keys ko match karke **weights** bante hain, phir Values ka mix banta hai.

"MRF" ka attention "Virat" pe jaye to samajh aata hai ki baat **cricket bat** ki hai, tyre ki nahi.

GPT jaise models mein token sirf **apne aur pehle wale** tokens dekhta hai, aage wale nahi.

---

## 6. Multi-head + Feed Forward

- **Multi-head:** kai attention ek saath, har ek alag tarah ke rishte pakad sakta hai
- **Feed Forward:** har token ki info ko aur process karta hai

Attention + Feed Forward = **ek layer**. Aisi **darjanon layers** upar-upar hoti hain, har layer ke saath samajh gehri hoti hai.

---

## 7. Next token prediction

Aakhir mein har possible token ka score banta hai, jo probability mein badalta hai:

| Token | Chance (example) |
|---|---|
| bat | 85% |
| pad | 6% |
| tyre | 2% |

**Temperature** kam ho to sabse likely wala zyada chunta hai, zyada ho to variety aati hai.

---

## 8. Loop

"bat" jud gaya, ab agla token predict hoga. Ye tab tak chalta hai jab tak **stop token** na aaye. Isliye jawab word-by-word aata dikhta hai.

**KV cache:** pehle tokens ki Keys aur Values save rehti hain, taaki har baar dobara calculate na karni padein.

---

## Yaad rakhne wali baatein

- **Context window** se bada text model ek saath nahi dekh sakta
- Model insaan ki tarah nahi padhta, **patterns se agla token** predict karta hai
- Isliye kabhi-kabhi **confidently galat** bhi bolta hai (hallucination)