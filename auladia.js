/*
var num1    //Global - não tem segurança, evitar
let num2    //funciona de fora para dentro da função e dentro
const total //apenas dentro da função e seu valor é imutável,
            //deve ser inicializada.
            */




function mostrar(){

    let nome = document.querySelector("#nome").value 
    let lg = document.querySelector("#login").value
    let sn = document.querySelector("#senha").value
    let mail = document.querySelector("#email").value


    alert("Seu nome é: " + nome + "/n Seu login é: " + lg + "/n Sua senha é: " + sn + "/n Seu email é: " + mail) //Concartenar



    console.log("Seu nome é: " + nome)
}