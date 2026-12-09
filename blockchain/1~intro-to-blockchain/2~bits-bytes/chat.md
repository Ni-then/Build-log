# Bits, Bytes & Uint8Array

### 1. Bit
- Bit : `0` or `1`

### 2. Bytes
- Bytes : 8 bits (with 8 switches)
- `2^8 = 255` combinations
- Note : number greater than `255` will not be able to fit in the 8 bits.

### 3. Normal Array

```javascript
const a = [100, 20, 30];
```

```text
[ 8 byte ] [ 8 byte ] [ 8 byte ]
```

### 4. Uint8Array

```javascript
const a = new Uint8Array([100, 200, 50]);

console.log(a);
```

```text
[ 1 byte ] [ 1 byte ] [ 1 byte ]
    100        200        50
```

### 5. What happens when a number exceeds 255?

```text
255 → 255
256 → 0
257 → 1
-
-
-
```

### 6. Example: Number greater than 255

```javascript
new Uint8Array([300]); // 300 fit nahi hoga
