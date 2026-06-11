/*
1. Crie uma função `saudacao` que retorna outra função com um nome como argumento
  e imprime: "Olá, [nome]!". 

2. Construa uma função chamada `multiplicador(x)` que retorna outra função. 
Esta deve multiplicar o valor recebido por `x`.

3. Explique com suas palavras o que é um closure e por que ele é útil.

R: Um closure pode ser definido como quando uma váriavel no escopo de uma função 
continua existindo mesmo depois da função ter terminado por consequência de outra
função interna. A função que guarda a segunda pode ser vista como um momento e a 
váriavel como um instante específico, ao se adicionar a segunda função esse instante
específico passa de algo passageiro para uma ação rotineira que permanece e pode ser 
alterada ou complementada.

4. Qual será o resultado do código abaixo? 
 function criarContador() { 
 let i = 0; 
 return function() {
  return ++i; 
 } } 
let c1 = criarContador(); 
let c2 = criarContador(); 
console.log(c1()); // ? 
console.log(c1()); // ? 
console.log(c2()); // ?

R: O valor impresso será 1,2 e 1. O primeiro "cosole.log" imprime o valor de 0 + 1,
o segundo de 1 + 1 e o terceiro volta para 0 + 1.

 */

//Atividade 1
let nome = "Gabriela";

function saudacao (){
    return function (){
        console.log("Olá "+ nome +"!");
    }
}

let oi = saudacao();
oi();

//Atividade 2
function multiplicador (x){
    return function (y){
        return x*y;
    }
}

let multiCinco = multiplicador(5);
console.log("O valor de x=5 vezes y=3 será: " + multiCinco(3))
