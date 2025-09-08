const messageInput = document.getElementById('messageInput');
const secretKey = document.getElementById('secretKey');
const output = document.getElementById('output');
const encodeBtn = document.getElementById('encodeBtn');
const decodeBtn = document.getElementById('decodeBtn');
const copyBtn = document.getElementById('copyBtn');

// XOR encryption/decryption function
function xorEncryptDecrypt(msg, key) {
    let result = '';
    for (let i = 0; i < msg.length; i++) {
        const charCode = msg.charCodeAt(i) ^ key.charCodeAt(i % key.length);
        result += String.fromCharCode(charCode);
    }
    return result;
}

// Convert to Base64 to handle non-printable characters
function encrypt(msg, key) {
    return btoa(xorEncryptDecrypt(msg, key));
}

function decrypt(msg, key) {
    return xorEncryptDecrypt(atob(msg), key);
}

// Event listeners
encodeBtn.addEventListener('click', () => {
    const msg = messageInput.value;
    const key = secretKey.value;
    if (!key) return alert("Please enter a secret key!");
    output.value = encrypt(msg, key);
});

decodeBtn.addEventListener('click', () => {
    const msg = messageInput.value;
    const key = secretKey.value;
    if (!key) return alert("Please enter the secret key to decode!");
    try {
        output.value = decrypt(msg, key);
    } catch {
        alert("Invalid message or key!");
    }
});

copyBtn.addEventListener('click', () => {
    output.select();
    document.execCommand('copy');
    alert('Message copied to clipboard!');
});
