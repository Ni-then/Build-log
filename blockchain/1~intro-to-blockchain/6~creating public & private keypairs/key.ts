// in order to create  a public / private keypair we need to follow this steps
// create a public private keypair
// define a msg to sign
// convert msg to Uint8Array
// sign the msg using the private key
// verify the msg using the public key

// EdDSA - Edwards-curve Digital Signature Algorithm  - ED25519

import * as ed from "@noble/ed25519";

async function EdDSA() {
    // Generate a secure random private key
    const privKey = ed.utils.randomPrivateKey();

    // Convert the message "hello world" to a Uint8Array
    const message = new TextEncoder().encode("hello world");

    // Generate the public key from the private key
    const pubKey = await ed.getPublicKeyAsync(privKey);

    // Sign the message
    const signature = await ed.signAsync(message, privKey);

    // Verify the signature
    const isValid = await ed.verifyAsync(signature, message, pubKey);

    // Output the result
    console.log(isValid); // Should print `true` if the signature is valid
}

EdDSA();


// ECDSA (Elliptic Curve Digital Signature Algorithm) - secp256k1
import * as secp from "@noble/secp256k1";

async function ECDSA() {
    const privKey = secp.utils.randomPrivateKey(); // Secure random private key
    // sha256 of 'hello world'
    const msgHash =
        "b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9";
    const pubKey = secp.getPublicKey(privKey);
    const signature = await secp.signAsync(msgHash, privKey); // Sync methods below
    const isValid = secp.verify(signature, msgHash, pubKey);
    console.log(isValid);
}

ECDSA();
