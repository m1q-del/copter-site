document.querySelector(".btn").onclick = checkUserData;

function checkUserData(){
    const email = document.querySelector(".email");
    const password = document.querySelector(".password");
    const errorEmail = document.querySelector(".error_email")
    const errorPassword = document.querySelector(".error_password")
    const errorEmailPassword = document.querySelector(".error_email_password")
    const lengthPassword = document.querySelector(".length_password")
    const error = document.querySelector(".error");

    error.textContent = "";

    const specialChar = ["!", "@", "#","$", "*"];

    errorEmail.textContent = ""
    errorPassword.textContent = ""
    errorEmailPassword.textContent = ""
    lengthPassword.textContent = ""

    if(email.value.length === 0 && password.value.length === 0 ){
        return errorEmailPassword.textContent = "Почта и пароль не введены"
    }

    if(email.value.length === 0 ){
        return errorEmail.textContent = "Почта не введена"
    }

    if(password.value.length === 0 ){
        return errorPassword.textContent= "Пароль не введен"
    }

    if(password.value.length < 5){
        return lengthPassword.textContent = "Пароль должен минимум иметь 5 символов"
    }

    if(!specialChar.some(char => password.value.includes(char))){
        return errorPassword.textContent = "Пароль должен иметь специальные символы (!@#$*)";
    }



    let valueEmail = email.value.trim();
    let valuePassword = password.value.trim();

    if(!valueEmail.includes("@")){
        return error.textContent = "Ошибка в почте, пропущен символ @"
    }

    if(!valueEmail.includes(".")){
        return error.textContent = "Ошибка в почте, пропущен символ ."
    }

    let idUser = Math.floor(Math.random()*100000)


    console.log(`Почта: ${valueEmail}`);
    console.log(`Пароль: ${valuePassword}`);
    console.log(`Id пользователя: ${idUser}`)
    email.value = "";
    password.value = "";
}

