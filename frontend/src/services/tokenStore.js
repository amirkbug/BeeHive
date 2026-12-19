let accessToken = null;
let tokenExpiresAt = null;

export function setAccessToken(token) {
  accessToken = token;

  // Get the JWT payload.
  const encodedPayload = token.split(".")[1];

  // Convert Base64URL to standard Base64.
  const base64Payload = encodedPayload.replace(/-/g, "+").replace(/_/g, "/");

  // Add missing Base64 padding.
  const paddedPayload = base64Payload.padEnd(
    Math.ceil(base64Payload.length / 4) * 4,
    "=",
  );

  // Decode Base64 and parse JSON.
  const payload = JSON.parse(atob(paddedPayload));

  // Convert expiration time from seconds to milliseconds.
  tokenExpiresAt = payload.exp * 1000;
}

export function getAccessToken() {
  return accessToken;
}

export function getTokenExpiresAt() {
  return tokenExpiresAt;
}

export function clearAccessToken() {
  accessToken = null;
  tokenExpiresAt = null;
}
