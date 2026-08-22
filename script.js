const passwordInput = document.getElementById("password");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

generateBtn.addEventListener("click", function () {

    const characters =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ" +
        "abcdefghijklmnopqrstuvwxyz" +
        "0123456789" +
        "!@#$%^&*";

    let password = "";

    for (let i = 0; i < 12; i++) {
        const randomIndex = Math.floor(
            Math.random() * characters.length
        );

        password += characters[randomIndex];
    }

    passwordInput.value = password;
});


copyBtn.addEventListener("click", function () {

    if (passwordInput.value === "") {
        alert("First generate a password!");
        return;
    }

    navigator.clipboard.writeText(passwordInput.value);

    alert("Password copied!");
});