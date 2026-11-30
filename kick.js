const axios = require("axios");
const crypto = require("crypto");

// Errors get logged with console.error(..., error); strip the request body (client secret,
// refresh token, auth code) and socket internals so they never reach logs.
axios.interceptors.response.use(undefined, error => {
    const safeConfig = error.config ? { method: error.config.method, url: error.config.url } : undefined;
    error.config = safeConfig;
    delete error.request;
    if (error.response) {
        error.response = { status: error.response.status, statusText: error.response.statusText, data: error.response.data };
    }
    return Promise.reject(error);
});

const KICK_OAUTH_BASE = "https://id.kick.com";
const KICK_API_BASE = "https://api.kick.com";

function base64Url(buffer) {
    return buffer
        .toString("base64")
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/g, "");
}

function generateRandomString(length = 32) {
    return base64Url(crypto.randomBytes(length));
}

function generatePKCE() {
    const codeVerifier = base64Url(crypto.randomBytes(64));

    const codeChallenge = base64Url(
        crypto
            .createHash("sha256")
            .update(codeVerifier)
            .digest()
    );

    return { codeVerifier, codeChallenge };
}

function createAuthorizationUrl({
    clientId,
    redirectUri,
    state,
    codeChallenge
}) {
    const params = new URLSearchParams();

    params.set("response_type", "code");
    params.set("client_id", clientId);
    params.set("redirect_uri", redirectUri);
    params.set("scope", "user:read chat:write channel:read");
    params.set("state", state);
    params.set("code_challenge", codeChallenge);
    params.set("code_challenge_method", "S256");

    return `${KICK_OAUTH_BASE}/oauth/authorize?${params.toString()}`;
}

async function exchangeCodeForToken({
    code,
    codeVerifier,
    clientId,
    clientSecret,
    redirectUri
}) {
    const body = new URLSearchParams();

    body.set("grant_type", "authorization_code");
    body.set("client_id", clientId);
    body.set("client_secret", clientSecret);
    body.set("redirect_uri", redirectUri);
    body.set("code_verifier", codeVerifier);
    body.set("code", code);

    const response = await axios.post(
        `${KICK_OAUTH_BASE}/oauth/token`,
        body.toString(),
        {
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
                Accept: "application/json"
            },
            timeout: 15000
        }
    );

    return response.data;
}

async function refreshAccessToken({
    refreshToken,
    clientId,
    clientSecret
}) {
    const body = new URLSearchParams();

    body.set("grant_type", "refresh_token");
    body.set("client_id", clientId);
    body.set("client_secret", clientSecret);
    body.set("refresh_token", refreshToken);

    const response = await axios.post(
        `${KICK_OAUTH_BASE}/oauth/token`,
        body.toString(),
        {
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
                Accept: "application/json"
            },
            timeout: 15000
        }
    );

    return response.data;
}

async function getCurrentUser(accessToken) {
    const response = await axios.get(
        `${KICK_API_BASE}/public/v1/users`,
        {
            headers: {
                Authorization: `Bearer ${accessToken}`,
                Accept: "application/json"
            },
            timeout: 15000
        }
    );

    if (
        !response.data ||
        !Array.isArray(response.data.data) ||
        response.data.data.length === 0
    ) {
        throw new Error("Kick returned no user information.");
    }

    return response.data.data[0];
}

async function getChannelBySlug(accessToken, slug) {
    const response = await axios.get(
        `${KICK_API_BASE}/public/v1/channels`,
        {
            params: { slug },
            headers: {
                Authorization: `Bearer ${accessToken}`,
                Accept: "application/json"
            },
            timeout: 15000
        }
    );

    if (
        !response.data ||
        !Array.isArray(response.data.data) ||
        response.data.data.length === 0
    ) {
        return null;
    }

    return response.data.data[0];
}


async function getLivestreamByBroadcasterId(
    accessToken,
    broadcasterUserId
) {
    const params =
        new URLSearchParams();

    params.append(
        "broadcaster_user_id",
        String(
            broadcasterUserId
        )
    );

    const response =
        await axios.get(
            `${KICK_API_BASE}/public/v1/livestreams?${params.toString()}`,
            {
                headers: {
                    Authorization:
                        `Bearer ${accessToken}`,

                    Accept:
                        "application/json"
                },

                timeout:
                    15000
            }
        );

    if (
        !response.data ||
        !Array.isArray(
            response.data.data
        ) ||
        response.data.data.length === 0
    ) {
        return null;
    }

    return response.data.data[0];
}

async function sendChatMessage(
    accessToken,
    broadcasterUserId,
    content
) {
    const response = await axios.post(
        `${KICK_API_BASE}/public/v1/chat`,
        {
            broadcaster_user_id: broadcasterUserId,
            content,
            type: "user"
        },
        {
            headers: {
                Authorization: `Bearer ${accessToken}`,
                "Content-Type": "application/json",
                Accept: "application/json"
            },
            timeout: 15000
        }
    );

    return response.data;
}

module.exports = {
    generateRandomString,
    generatePKCE,
    createAuthorizationUrl,
    exchangeCodeForToken,
    refreshAccessToken,
    getCurrentUser,
    getChannelBySlug,
    getLivestreamByBroadcasterId,
    sendChatMessage
};
