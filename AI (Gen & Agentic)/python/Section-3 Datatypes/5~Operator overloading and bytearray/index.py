# operator overloading
print(2 + 3)           # 5        (jodna)
print("py" + "thon")   # python   (strings join)
print([1, 2] * 2)      # [1, 2, 1, 2]   (repeat)

# byte array
data = bytearray(b"cat")
print(data[0])           # 99  ('c' ka number)

data[0] = ord("b")       # ord = letter ka number
print(data)              # bytearray(b'bat')