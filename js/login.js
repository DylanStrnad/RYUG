function setBackground(e) {
    if (e.type == "focus") {
        e.target.style.backgroundColor = "#57B2E4";
    }
    else if (e.type == "blur") {
        e.target.style.backgroundColor = "white";
    }
}

window.addEventListener("load", function(){
    var cssSelector = "input[type=email],input[type=password]";
    var fields = document.querySelectorAll(cssSelector);

    for (i=0; i<fields.length; i++)
    {
        fields[i].addEventListener("focus", setBackground);
        fields[i].addEventListener("blur", setBackground);
    }
});

function wrong_pwd(){
    const wrong_pwd = "<div> Answer: password = 'password' </div>";
    return wrong_pwd;
}
function wrong_username(){
    const wrong_pwd = "<div> Please enter any username. </div>";
    return wrong_pwd;
}
const login_button = document.querySelector("#login-button");
let wrong = false;
login_button.addEventListener("click", () => {
    const usernameInput = document.querySelector("#input-username");
    const passwordInput = document.querySelector("#input-password");
    //password must be valid and any username must be entered
    if (passwordInput.value === "password" && usernameInput.value != "") {
        window.location.href = "welcome.html";
    } else if(wrong === false){
        if (usernameInput.value === ""){
            usernameInput.insertAdjacentHTML("afterend", wrong_username());
        }
        if (passwordInput.value != "password"){
            passwordInput.insertAdjacentHTML("afterend", wrong_pwd());
        }
        wrong = true;
    }
});