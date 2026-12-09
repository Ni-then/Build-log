const arrayOfbytes = [100,200,34];
//                     8b  8b  8b
let bytes = new Uint8Array([0, 255, 127, 128,256]);
// 256 -> 0 ( UInt8Array Enforces constraints - It makes sure every element doesn’t exceed 255.)
console.log(bytes)

let uint8Arr = new Uint8Array([0, 255, 127, 128]);
uint8Arr[1] = 300; // 300 - 256 = 44 (uint8 insure no ele exceed 255 so next ele then 255 will become 0 and then 1 and soo on..)
console.log(uint8Arr)