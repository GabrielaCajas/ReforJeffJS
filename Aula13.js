/*1. Crie uma função chamada `executarDuasVezes` que recebe uma função como 
argumento e a executa duas vezes.

2. Construa uma função chamada `criarSaudacao(saudacao)` que retorna outra
função que recebe o nome da pessoa. 

3. Escreva uma função `calcular` que recebe dois números e uma função de 
operação (como soma, subtração etc.). 

4. (Desafio) Implemente uma função 
`compose(f, g)` que retorna uma nova função onde `f(g(x))` é executado.*/ 

//Atividade 1
let a = 1
let b = 2
function Multi(){
    console.log(a * b)
}
function executarDuasVezes(c){
   c()
   c()
}
executarDuasVezes(Multi)

//Atividade 2
function criarSaudacao(saudacao){
    return function(nome){
        console.log(saudacao + nome)
    }
}

let Ola = criarSaudacao("Olá ")
console.log(Ola("Gabriela"))

//Atividade 3
function calcular (a,b, operacao){
    return(a, b)
}
function soma(){
    return a + b
}
function subtracao(){
    return a - b
}

let subtracaoNum = calcular(4,2,subtracao)
console.log(subtracaoNum)
let somaNum = calcular(3,1,soma)
console.log(somaNum)

//Atividade 4 
function compose (f,g){
    return function(x){
        return f(g(x))
    }
}

function dividir(x){
    return x/2
}

function dobrar (x){
    return x*2
}
let divNum = compose(dividir,dobrar)
console.log(divNum(10))