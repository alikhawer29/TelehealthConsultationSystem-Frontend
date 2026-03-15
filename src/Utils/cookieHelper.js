/**
 * Sets a secure cookie with proper security attributes
 * @param {string} name - Cookie name
 * @param {string} value - Cookie value
 */
export const setSecureCookie = (name, value) => {
  // Encode the value to prevent injection
  const encodedValue = encodeURIComponent(value);

  // Build cookie string with all security attributes
  const cookieString = [
    `${name}=${encodedValue}`,
    "path=/",
    // ❌ remove HttpOnly (not possible in JS)
    process.env.NODE_ENV === "production" ? "Secure" : "",
    "SameSite=Strict",
    // ❌ skip domain on localhost
  ]
    .filter(Boolean)
    .join("; ");
    /*
  const cookieString = [
    `${name}=${encodedValue}`,
    "path=/",
    "HttpOnly",
    "Secure",
    "SameSite=Strict",
    // Note: In development, domain might need to be commented out or adjusted
    // eslint-disable-next-line no-undef
    process.env.NODE_ENV === "production"
      ? `domain=${window.location.hostname}`
      : "",
  ]
    .filter(Boolean)
    .join("; ");
  */
  // Set the cookie
  document.cookie = cookieString;
};

/**
 * Removes a cookie by setting its expiration to the past
 * @param {string} name - Cookie name to remove
 */
export const removeCookie = (name) => {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; HttpOnly; Secure; SameSite=Strict`;
};
