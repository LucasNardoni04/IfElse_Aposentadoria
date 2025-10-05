let idade = prompt("Informe a sua idade: ")
let tempoContribuicao = prompt("Informe o tempo de contribuição: ")

if (idade >=65 || tempoContribuicao >= 30){
    document.getElementById("situacao").innerHTML += "Você pode se aposentar!";
} else {
    document.getElementById("situacao").innerHTML += "Você não pode se aposentar!"
}