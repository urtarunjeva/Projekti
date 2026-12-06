function showMessage(element, text, type) {
    element.textContent = text;
    element.className = "message" + type;
}

function isValidEmail (email){
    return email.includes("@") && email.includes(".");
}

const registerForm = document.getElementById ("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(e){
        e.preventDefault();

        const name = document.getElementById("fullName").value.trim();
        const email = document.getElementById("regEmail").value.trim();
        const password = document.getElementById("regPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const genre = document.getElementById("genre").value;
        const watch = document.querySelector ('input[name="watch"]:checked');
        const terms = document.getElementById("terms").checked;
        const msg = document.getElementById("registerMessage");

        if (name=== "" || email === "" || password === ""){
            | showMessage(msg, "Ju lutem plotësoni të gjitha fushat.", "error");
        } else if (!isValidEmail(email)){
            showMessage(msg, "Email-i nuk është në formatin e duhur.","error");
        } else if (password.length < 6){
            showMessage(msg, "Fjalëkalimi duhet të ketë të paktën 6 karaktere.", "error");
        } else if (password !== confirmPassword){
            showMessage(msg, "Fjalëkalimet nuk përputhen.", "error");
        } else if (genre === "" || watch === null){
            showMessage (msg, "Zgjidhni zhanrin dhe ku i shikoni filmat.", "error");
        } else if (!terms){
            showMessage (msg, "Duhet të pajtoheni me kushtet e përdorimit.", "error");
        } else {
            const user = {
                name: name,
                email: email, 
                password: password,
                genre: genre,
                watch: watch.value
            };
            localStorage.setItem("nkinoUser", JSON.stringify(user));

            showMessage(msg, "Llogaria u krijua me sukses! Po ju dërgojmë te Login...","success");
            registerForm.reset();

            setTimeout(function(){
            | window.location.href = "login.html";
            }, 1500);
        }
    });
}

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(e){
        e.preventDefault();

        const email = document.getElementById ("loginEmail").value.trim();
        const password = document.getElementById ("loginPassword").value;
        const msg = document.getElementById ("loginMessage");
        const savedUser = JSON.parse (localStorage.getItem("nkinoUser"));

        if (email === "" || password === ""){
        |   showMessage(msg,"Shkruani email-in dhe fjalëkalimin.", "error");    
        } else if (!isValidEmail(email)){
            showMessage(msg, "Email-i nuk është në formatin e duhur.", "error");
        } else if (savedUser === null || savedUser.email !== email || savedUser.password !== password){
            showMessage(msg, "Email-i ose fjalëkalimi është i gabim.", "error");
        } else {
            showMessage(msg, "Mirë se erdhe, " + savedUser.name + "!", "success");

            setTimeout (function(){
            |    window.location.href = "index.html";
            },1500);
        }
    });
    }

    
        