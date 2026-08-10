const crypto = require("crypto");

// Access/refresh tokens are encrypted at rest in accounts.db using this key.
// Derived from ENCRYPTION_KEY if set, otherwise from SESSION_SECRET (with a warning),
// so existing installs don't hard-break — but you should set ENCRYPTION_KEY explicitly.
const rawKey = process.env.ENCRYPTION_KEY || process.env.SESSION_SECRET;

if (!process.env.ENCRYPTION_KEY) {
    console.warn(
        "WARNING: ENCRYPTION_KEY is not set. Falling back to SESSION_SECRET " +
        "to encrypt stored Kick tokens. Set a dedicated ENCRYPTION_KEY in .env " +
        "for production use."
    );
}

const key = crypto.createHash("sha256").update(String(rawKey)).digest();

const ALGORITHM = "aes-256-gcm";
const IV_LENGTH = 12;

function encrypt(plainText) {
    if (plainText === null || plainText === undefined) {
        return null;
    }

    const iv = crypto.randomBytes(IV_LENGTH);
    const cipher = crypto.createCipheriv(ALGORITHM, key, iv);

    const encrypted = Buffer.concat([
        cipher.update(String(plainText), "utf8"),
        cipher.final()
    ]);

    const authTag = cipher.getAuthTag();

    // Stored as base64(iv):base64(authTag):base64(ciphertext)
    return `${iv.toString("base64")}:${authTag.toString("base64")}:${encrypted.toString("base64")}`;
}

function decrypt(payload) {
    if (payload === null || payload === undefined) {
        return null;
    }

    const parts = String(payload).split(":");

    if (parts.length !== 3) {
        // Not in encrypted format — likely legacy plaintext data from before
        // encryption was added. Return as-is so old installs keep working;
        // it will be re-encrypted the next time the token is refreshed.
        return payload;
    }

    const [ivB64, authTagB64, cipherTextB64] = parts;

    try {
        const decipher = crypto.createDecipheriv(
            ALGORITHM,
            key,
            Buffer.from(ivB64, "base64")
        );

        decipher.setAuthTag(Buffer.from(authTagB64, "base64"));

        const decrypted = Buffer.concat([
            decipher.update(Buffer.from(cipherTextB64, "base64")),
            decipher.final()
        ]);

        return decrypted.toString("utf8");
    } catch (error) {
        console.error("Failed to decrypt stored token:", error.message);
        return null;
    }
}

module.exports = { encrypt, decrypt };
