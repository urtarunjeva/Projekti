const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function(){
    nav.classList.toggle("open");
});

const toggleButtons = document.querySelectorAll (".toggle-pass");

toggleButtons.forEach(function(button){
    button.addEventListener("click", function(){
        const input = document.getElementById (button.dataset.target);

        if (input.type === "password"){
            input.type = "text";
            button.textContent= "Fshih";
        } else {
            input.type = "password";
            button.textContent= "Shfaq";
        }
    });
});