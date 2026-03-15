import { decryptPassword, encryptPassword } from "./helper";

// Save email & encrypted password
export function saveCredentials(email, password, rememberMe) {
    const encryptedPassword = encryptPassword(password);

    if (rememberMe) {
        localStorage.setItem("rememberedEmail", email);
        localStorage.setItem("encryptedPassword", encryptedPassword);
    }
}

// Load and decrypt credentials
export function loadCredentials() {
    const email =
        localStorage.getItem("rememberedEmail");

    const encryptedPassword =
        localStorage.getItem("encryptedPassword");

    const password = encryptedPassword ? decryptPassword(encryptedPassword) : "";

    return { email, password };
}

// Clear stored credentials
export function clearCredentials() {
    localStorage.removeItem("rememberedEmail");
    localStorage.removeItem("encryptedPassword");
    sessionStorage.removeItem("rememberedEmail");
    sessionStorage.removeItem("encryptedPassword");
}
