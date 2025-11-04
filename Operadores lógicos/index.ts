const numero: number = 4;

if (numero % 2 === 0) {
  console.log("número é par");
} else {
  console.log("número é ímpar");
}

const num1: number = 2;
const num2: number = 8;

if (num1 > num2) {
  console.log(`número maior é: ${num1}`);
} else if (num2 > num1) {
  console.log(`número maior é: ${num2}`);
} else {
  console.log("números são iguais");
}

const numerolog: number = 2;

if (numerolog > 0) {
  console.log("O número é positivo");
} else if (numerolog < 0) {
  console.log("O número é negativo");
} else {
  console.log("Número igual a zero");
}

const numeroTest: number = 5;

if (numeroTest > 0) {
  console.log("Número positivo");
} else if (numeroTest < 0) {
  console.log("Número negativo");
} else {
  console.log("Número igual a zero");
}
let idade: number = 18;

if (idade >= 18) {
  console.log("Pode tirar a carteira de motorista.");
} else {
  console.log("Não pode tirar a carteira de motorista.");
}

// -----------------------------------------

let nota1: number = 8;
let nota2: number = 6;
let nota3: number = 7;

let media: number = (nota1 + nota2 + nota3) / 3;

if (media >= 7) {
  console.log(`Aprovado com média ${media.toFixed(2)}`);
} else {
  console.log(`Reprovado com média ${media.toFixed(2)}`);
}

// -----------------------------------------



idade = 15;

if (idade < 12) {
  console.log("Criança");
} else if (idade <= 17) {
  console.log("Adolescente");
} else {
  console.log("Adulto");
}

// -----------------------------------------

const senhaCorreta: string = "1234";
const senhaDigitada: string = "1234";

if (senhaDigitada === senhaCorreta) {
  console.log("Acesso permitido!");
} else {
  console.log("Senha incorreta!");
}

// -----------------------------------------



let valorCompra: number = 150;
let valorFinal: number = valorCompra;

if (valorCompra > 100) {
  valorFinal = valorCompra * 0.9; // 10% de desconto
}

console.log(`Valor final da compra: R$ ${valorFinal.toFixed(2)}`);

// -----------------------------------------


let a: number = 5;
let b: number = 7;
let c: number = 10;

if (a + b > c && a + c > b && b + c > a) {
  console.log("Os lados formam um triângulo!");
} else {
  console.log("Os lados NÃO formam um triângulo.");
}

// -----------------------------------------


let ano: number = 2024;

if (ano % 4 === 0) {
  console.log(`${ano} é um ano bissexto!`);
} else {
  console.log(`${ano} não é bissexto.`);
}
