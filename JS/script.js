let main = document.querySelector(".main")
let FrontTitle = document.querySelector(".FrontTitle")
let game = document.querySelector(".game")
let play = document.querySelector(".play")
let FirstUi         = document.querySelector(".FirstUi")
let FirstName      = document.querySelector(".FirstName")
let FirstNameError      = document.querySelector(".FirstNameError")
let FirstLogin      = document.querySelector(".FirstLogin")
let FirstReady      = document.querySelector(".FirstReady")
let SecondUi        = document.querySelector(".SecondUi")
let SecondName     = document.querySelector(".SecondName")
let SecondNameError     = document.querySelector(".SecondNameError")
let SecondLogin     = document.querySelector(".SecondLogin")
let SecondReady     = document.querySelector(".SecondReady")
let Next            = document.querySelector(".Next")
let FirstPlaybox = document.querySelector(".FirstPlaybox")
let FirstPlayer = document.querySelector(".FirstPlayer")
let FirstInput = document.querySelector(".FirstInput")
let FirstError = document.querySelector(".FirstError")
let FirstBtn = document.querySelector(".FirstBtn")
let SecondPlaybox = document.querySelector(".SecondPlaybox")
let SecondPlayer = document.querySelector(".SecondPlayer")
let SecondInput = document.querySelector(".SecondInput")
let SecondError = document.querySelector(".SecondError")
let SecondBtn = document.querySelector(".SecondBtn")
let Firsttitle = document.querySelector(".FirstTitle")
let title = document.querySelector(".title")
let FirstWinBox = document.querySelector(".FirstWinBox")
let SecondWinBox = document.querySelector(".SecondWinBox")
let chances = document.querySelector(".Chances")


play.addEventListener("click", () =>{
    FrontTitle.style.display = "none"
    game.style.display = "none"
    play.style.display = "none"
    main.style.display = "block"
})

FirstLogin.addEventListener("click", () => {
    let name = Number(FirstName.value)

    if(name){
        FirstNameError.innerHTML = "Sorry, Enter Your Name";
        setTimeout(() => {FirstNameError.innerHTML = ""},3000)
    }else if (name == "") {
         FirstNameError.innerHTML = "Please, Enter Your Name";
         setTimeout(() => {FirstNameError.innerHTML = ""},3000)
    } else {
        FirstName.style.display = "none";
        FirstNameError.style.display = "none";
        FirstLogin.style.display = "none";
        FirstReady.style.display = "block";
    }
})


SecondLogin.addEventListener("click", () => {
    let name = Number(SecondName.value)

    if(name){
        SecondNameError.innerHTML = "Sorry, Enter Your Name";
        setTimeout(() => {SecondNameError.innerHTML = ""},3000)
    }else if (name == "") {
         SecondNameError.innerHTML = "Please, Enter Your Name";
         setTimeout(() => {SecondNameError.innerHTML = ""},3000)
    } else {
        SecondName.style.display = "none";
        SecondNameError.style.display = "none";
        SecondLogin.style.display = "none";
        SecondReady.style.display = "block";
        Next.style.opacity       = "100%";
    }
})

Next.addEventListener("click", () =>
     {
        FirstUi.style.display = "none";
        SecondUi.style.display = "none";
        Next.style.display      = "none";
        FirstPlaybox.style.display = "block"
        FirstPlayer.innerHTML = "1st Player:  " + FirstName.value
})

FirstBtn.addEventListener("click", () => {
    let value = Number(FirstInput.value)

    if (!value){
        FirstError.innerHTML = "Sorry, Enter A Number"
        setTimeout(() => {FirstError.innerHTML = ""},3000)
    }else if(value == ""){
        FirstError.innerHTML = "Please, Enter A Number"
        setTimeout(() => {FirstError.innerHTML = ""},3000)
    }else if (value < 1 || value > 10){
        FirstError.innerHTML = "Number Must Be Between 1-10"
        setTimeout(() => {FirstError.innerHTML = ""},3000)
    }else{
        FirstPlaybox.style.display = "none"
        SecondPlaybox.style.display = "block"
        SecondPlayer.innerHTML = "2nd Player:  " + SecondName.value
    }
})


let chance = 5

SecondBtn.addEventListener("click", () => {
    let value = Number(SecondInput.value)

    if (!value){
        SecondError.innerHTML = "Sorry, Enter A Number"
        setTimeout(() => {SecondError.innerHTML = ""},3000)
    }else if(value == ""){
        SecondError.innerHTML = "Please, Enter A Number"
        setTimeout(() => {SecondError.innerHTML = ""},3000)
    }else if (value < 1 || value > 10){
        SecondError.innerHTML = "Number Must Be Between 1-10"
        setTimeout(() => {SecondError.innerHTML = ""},3000)
    }else{
        if(SecondInput.value != FirstInput.value){
            chance--
            if(chance ===5){
                chances.innerHTML = "❤️ ❤️ ❤️ ❤️ ❤️"
            }
            else if(chance === 4){
                chances.innerHTML = "Remaining Lives: ❤ ❤ ❤ ❤ ♡ "
            }
            else if(chance === 3){
                chances.innerHTML = "Remaining Lives: ❤ ❤ ❤ ♡ ♡ "
            }
            else if(chance === 2){
                chances.innerHTML = "Remaining Lives: ❤ ❤ ♡ ♡ ♡ "
            }
            else if(chance === 1){
                chances.innerHTML = "Remaining Lives: ❤ ♡ ♡ ♡ ♡ "
            }
            if(chance === 0 || chance < 0){
                SecondPlaybox.style.display =  "none"
                FirstWinBox.style.display = "block"
                Firsttitle.innerHTML = FirstName.value + "  Wins"

            }
        }else{
            SecondPlaybox.style.display = "none"
            SecondWinBox.style.display = "block"
            title.innerHTML = SecondName.value + "  Wins"
        }
    }
})