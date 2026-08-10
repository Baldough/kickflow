const crypto =
    require("crypto");

function getEncryptionKey() {
    const source =
        process.env.SESSION_SECRET;

    if (!source) {
        throw new Error(
            "SESSION_SECRET is required to encrypt saved Kick credentials."
        );
    }

    return crypto
        .createHash("sha256")
        .update(
            String(source)
        )
        .digest();
}

function encryptSecret(
    value
) {
    if (
        value === undefined ||
        value === null ||
        String(value).length === 0
    ) {
        return null;
    }

    const key =
        getEncryptionKey();

    const iv =
        crypto.randomBytes(12);

    const cipher =
        crypto.createCipheriv(
            "aes-256-gcm",
            key,
            iv
        );

    const encrypted =
        Buffer.concat([
            cipher.update(
                String(value),
                "utf8"
            ),

            cipher.final()
        ]);

    const authTag =
        cipher.getAuthTag();

    return [
        "v1",
        iv.toString("base64"),
        authTag.toString("base64"),
        encrypted.toString("base64")
    ].join(".");
}

function decryptSecret(
    payload
) {
    if (!payload) {
        return null;
    }

    const parts =
        String(payload)
            .split(".");

    if (
        parts.length !== 4 ||
        parts[0] !== "v1"
    ) {
        throw new Error(
            "Saved credential format is invalid."
        );
    }

    const key =
        getEncryptionKey();

    const iv =
        Buffer.from(
            parts[1],
            "base64"
        );

    const authTag =
        Buffer.from(
            parts[2],
            "base64"
        );

    const encrypted =
        Buffer.from(
            parts[3],
            "base64"
        );

    const decipher =
        crypto.createDecipheriv(
            "aes-256-gcm",
            key,
            iv
        );

    decipher.setAuthTag(
        authTag
    );

    const decrypted =
        Buffer.concat([
            decipher.update(
                encrypted
            ),

            decipher.final()
        ]);

    return decrypted.toString(
        "utf8"
    );
}

module.exports = {
    encryptSecret,
    decryptSecret
};
