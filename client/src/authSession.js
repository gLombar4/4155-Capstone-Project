export const AUTH_SESSION_CHANGED = "gameboxd-auth-session-changed";

export function getAuthenticatedUsername() {
    const accessToken = localStorage.getItem("accessToken");
    if (!accessToken) {
        return null;
    }

    return localStorage.getItem("user_name");
}

export function getAuthenticatedUserId() {
    const storedUserId = localStorage.getItem("user_id");
    if (storedUserId) {
        return Number(storedUserId);
    }

    const decodedPayload = getAccessTokenPayload();
    return decodedPayload?.id ? Number(decodedPayload.id) : null;
}

export function getAuthenticatedRole() {
    return getAccessTokenPayload()?.role ?? null;
}

function getAccessTokenPayload() {
    const accessToken = localStorage.getItem("accessToken");
    if (!accessToken) {
        return null;
    }

    try {
        const payload = accessToken.split(".")[1];
        const normalizedPayload = payload.replace(/-/g, "+").replace(/_/g, "/");
        const paddedPayload = normalizedPayload.padEnd(
            normalizedPayload.length + ((4 - (normalizedPayload.length % 4)) % 4),
            "=",
        );
        return JSON.parse(atob(paddedPayload));
    } catch {
        return null;
    }
}

export function getAuthHeaders(headers = {}) {
    const accessToken = localStorage.getItem("accessToken");
    return accessToken
        ? { ...headers, Authorization: `Bearer ${accessToken}` }
        : headers;
}

export function clearAuthSession() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user_name");
    localStorage.removeItem("user_id");
    window.dispatchEvent(new Event(AUTH_SESSION_CHANGED));
}
