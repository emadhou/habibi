async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}

async function checkPassword() {
    const input = document.getElementById("passwordInput").value;
    const error = document.getElementById("errorMessage");

    // 🔐 Passwort-Hash (ersetze mit deinem eigenen Passwort)
    const correctHash = "f24d750fbe2177c3a825137b3fad30f1d49fd0da716e51ef176ccaa0086b1ce8";
    // Hash von "1234"

    // 🌐 Notion-Seite oder andere URL
    const targetUrl = "https://famous-smoke-2a0.notion.site/1e63e3c5545480a7ad86db2498b5848e?source=copy_link";

    const inputHash = await hashPassword(input);

    if (inputHash === correctHash) {
        error.style.color = "#2ecc71";
        error.innerText = "✓ الوصول مسموح";

        setTimeout(() => {
            window.location.href = targetUrl;
        }, 700);
    } else {
        error.style.color = "#ff4d4d";
        error.innerText = "كلمة سر خاطئة";

        document.querySelector(".login-card").classList.add("shake");
        setTimeout(() => {
            document.querySelector(".login-card").classList.remove("shake");
        }, 500);
    }
}

// Enter-Taste unterstützt
document.getElementById('passwordInput').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        checkPassword();
    }
});
