const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "/api").replace(
  /\/$/,
  "",
);

const ACCESS_TOKEN_KEY = "nexa_access_token";
const REFRESH_TOKEN_KEY = "nexa_refresh_token";

export class ApiError extends Error {
  constructor(message, status, data = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

export function getAccessToken() {
  return sessionStorage.getItem(ACCESS_TOKEN_KEY);
}

export function storeTokens(tokens) {
  sessionStorage.setItem(ACCESS_TOKEN_KEY, tokens.access);
  sessionStorage.setItem(REFRESH_TOKEN_KEY, tokens.refresh);
}

export function clearTokens() {
  sessionStorage.removeItem(ACCESS_TOKEN_KEY);
  sessionStorage.removeItem(REFRESH_TOKEN_KEY);
}

function getMessage(data, fallback) {
  if (typeof data?.detail === "string") return data.detail;
  if (data && typeof data === "object") {
    const firstError = Object.values(data).flat().find((value) => typeof value === "string");
    if (firstError) return firstError;
  }
  return fallback;
}

async function refreshAccessToken() {
  const refresh = sessionStorage.getItem(REFRESH_TOKEN_KEY);
  if (!refresh) return false;

  let response;
  try {
    response = await fetch(`${API_BASE_URL}/token/refresh/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh }),
    });
  } catch {
    clearTokens();
    return false;
  }

  if (!response.ok) {
    clearTokens();
    return false;
  }

  const tokens = await response.json();
  sessionStorage.setItem(ACCESS_TOKEN_KEY, tokens.access);
  return true;
}

let refreshInProgress;

async function request(path, { body, headers = {}, method = "GET", auth = true } = {}, retry = true) {
  const requestHeaders = new Headers(headers);
  if (body !== undefined) requestHeaders.set("Content-Type", "application/json");

  const access = getAccessToken();
  if (auth && access) requestHeaders.set("Authorization", `Bearer ${access}`);

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: requestHeaders,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (response.status === 401 && auth && retry && sessionStorage.getItem(REFRESH_TOKEN_KEY)) {
    refreshInProgress ??= refreshAccessToken().finally(() => {
      refreshInProgress = undefined;
    });
    if (await refreshInProgress) return request(path, { body, headers, method, auth }, false);
  }

  if (response.status === 401 && auth && access) {
    clearTokens();
    window.dispatchEvent(new Event("nexa:unauthorized"));
  }

  const data = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(
      getMessage(data, `Erreur API (${response.status}).`),
      response.status,
      data,
    );
  }

  return data;
}

export const api = {
  health: () => request("/health/", { auth: false }),
  register: (data) => request("/auth/register/", { method: "POST", body: data, auth: false }),
  login: (data) => request("/token/", { method: "POST", body: data, auth: false }),
  me: () => request("/auth/me/"),
  conversations: () => request("/chat/conversations/"),
  createConversation: (title = "") =>
    request("/chat/conversations/", {
      method: "POST",
      body: title ? { title } : {},
    }),
  updateConversation: (conversationId, data) =>
    request(`/chat/conversations/${conversationId}/`, {
      method: "PATCH",
      body: data,
    }),
  messages: (conversationId) =>
    request(`/chat/conversations/${conversationId}/messages/`),
  sendMessage: (conversationId, content) =>
    request(`/chat/conversations/${conversationId}/messages/`, {
      method: "POST",
      body: { content },
    }),
};
