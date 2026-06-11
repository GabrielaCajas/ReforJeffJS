
// Laçao for para exibir os numeros de 1 a 10
for (let i = 1; i <=10; i++){
    console.log(i);
}

//Soma acumulativa dos números de 1 a 5 usando while
let num = 1;
let soma = 0;

while( num <=5){
 soma += num;
 num++;
 console.log(soma);
}

//Do..while para pedir senha '1234'

let senha;

do{
    senha = prompt("Digite a senha:"); 
} while(senha != "1234");