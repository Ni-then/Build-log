# Tokenization

Tokenization is a process in which every piece of a word or text is converted into a number that the model can understand.

## 1. Basic Example

**Input:**
```text
what is the capital of india
```

**Tokens:**
```text
13347, 382, 290, 9029, 328, 42045
```

## 2. How Tokenization Works

### Example 1

```text
ex |plain| the concept of token
```

**Tokens:**
```text
490, 26330, 290, 8496, 328, 6602
```

### Example 2

```text
ex |plain the concept of token|ization
```

**Tokens:**
```text
490, 26330, 290, 8496, 328, 6602, 2860
```

### Previous vs New Assumption

| Previous assumption | New assumption |
|---|---|
| Every word → Token | Frequently occurring sequences have their own set tokens. |

Words that have meaning are tokenized, but the tokenizer also tries to tokenize sequences that don't form meaningful words.

### Example 3

```text
ex |plain the concept of oh |lele| ization
```

**Tokens:**
```text
490, 26330, 290, 8496, 328, 8718, 59428, 2860
```

**Important points:**
- Words that don't make sense also have some tokens associated with them.
- This breakdown depends on the context of the statement.
- Frequently occurring sequences have their own set tokens.

## 3. Tokenization of Numbers and Languages

### Numbers

Even numbers can be broken down into multiple tokens.

**Example:**

```text
1000
```

| Token | Token ID |
|---|---:|
| `100` | 1353 |
| `0` | 15 |

### Languages

- Hindi and other languages have more complex tokenization.
- Maths and arithmetic are also tokenized.
- Tokenization can break numbers into smaller tokens.

## 4. Why Do We Use Different Tokens?

**Question:** Why do we use different tokens even for the same word?

Consider these examples:

| Input | Tokenization | Token ID |
|---|---|---|
| `india` | `india` | 123520 |
| `yesindia` | `yes` + `india` | 6763, 123520 |
| `good india` | `good` + ` india` | 30744, 42045 |

The same word `india` can have different token IDs depending on the context.

## 5. Why Not Use a Fixed Token for Spaces?

We can use a fixed token, like `5`, to represent a space. But there is a catch.

Consider this sentence:

```text
what is the capital of india
```

Suppose every word has a separate token:

| Word | Token |
|---|---:|
| `what` | 1 |
| `is` | 2 |
| `the` | 3 |
| `capital` | 4 |
| `of` | 5 |
| `india` | 6 |

**Total tokens used = 6**

Now, if we use `0` to represent every space:

```text
1, 0, 2, 0, 3, 0, 4, 0, 5, 0, 6, 0
```

**Total tokens used = 12**

<escape>### Comparison</escape>

| Method | Token sequence | Total tokens |
|---|---|---:|
| Without separate space tokens | `1, 2, 3, 4, 5, 6` | 6 |
| With separate space tokens | `1, 0, 2, 0, 3, 0, 4, 0, 5, 0, 6, 0` | 12 |

This is why spaces can also be represented as part of tokens instead of always using a separate space token.