document.addEventListener("DOMContentLoaded", function () {
    const loginBtn = document.querySelector(".login-btn");

    loginBtn.addEventListener("click", function () {
        loginBtn.textContent = loginBtn.textContent === "Iniciar sesión"
            ? "Cerrar sesión"
            : "Iniciar sesión";
    });

    const likeButtons = document.querySelectorAll(".like-btn");
    likeButtons.forEach(button => {
        button.addEventListener("click", function () {
            let currentLikes = parseInt(button.textContent);
            currentLikes++;
            button.textContent = `${currentLikes} Me gusta`;
        });
    });

    const profileBtn = document.querySelector(".profile-btn");

    profileBtn.addEventListener("click", function () {
        alert("tas viendo el perfil calvito aña aña");
    });
});
