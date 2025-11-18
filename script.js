document.addEventListener("DOMContentLoaded", function () {
    const USERS_ENDPOINT = "https://691bcd333aaeed735c8e587c.mockapi.io/api/v1/users";

    const btnLogin = document.getElementById("btnLogin");

    // Tạo form login popup
    const loginForm = document.createElement("div");
    loginForm.style.display = "none";
    loginForm.style.position = "absolute";
    loginForm.style.top = "60px";
    loginForm.style.right = "20px";
    loginForm.style.background = "white";
    loginForm.style.padding = "20px";
    loginForm.style.border = "1px solid #ccc";
    loginForm.style.borderRadius = "8px";
    loginForm.style.zIndex = "1000";

    const inputUser = document.createElement("input");
    inputUser.type = "text";
    inputUser.placeholder = "Username";
    inputUser.className = "form-control mb-2";

    const inputPass = document.createElement("input");
    inputPass.type = "password";
    inputPass.placeholder = "Password";
    inputPass.className = "form-control mb-2";

    const submitBtn = document.createElement("button");
    submitBtn.textContent = "Login";
    submitBtn.className = "btn btn-primary w-100 mb-2";

    const msg = document.createElement("p");
    msg.style.fontWeight = "bold";

    loginForm.append(inputUser, inputPass, submitBtn, msg);
    document.body.appendChild(loginForm);

    btnLogin.addEventListener("click", () => {
        loginForm.style.display = loginForm.style.display === "none" ? "block" : "none";
    });

    submitBtn.addEventListener("click", async () => {
        const username = inputUser.value.trim();
        const password = inputPass.value.trim();

        if (!username || !password) {
            msg.textContent = "Nhập username và password!";
            msg.style.color = "red";
            return;
        }

        try {
            const res = await fetch(USERS_ENDPOINT);
            const users = await res.json();

            const user = users.find(u => u.username === username && u.password === password);
            if (user) {
                msg.textContent = "Đăng nhập thành công! ✅";
                msg.style.color = "green";
                localStorage.setItem("user", JSON.stringify(user));
                loginForm.style.display = "none";
            } else {
                msg.textContent = "Sai username hoặc password! ❌";
                msg.style.color = "red";
            }
        } catch (err) {
            msg.textContent = "Lỗi kết nối API! ❌";
            msg.style.color = "red";
            console.error(err);
        }
    });
});
