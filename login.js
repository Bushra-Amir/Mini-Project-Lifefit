
// ============================
// LOGIN
// ============================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        let users = JSON.parse(localStorage.getItem("users")) || [];

        let validUser = users.find(function(user){

            return user.email === email &&
                   user.password === password;

        });

        if (validUser) {

            alert("Login Successful!");

            window.location.href = "index.html";

        }
        else {

            alert("Invalid Email or Password!");

        }

    });

}

