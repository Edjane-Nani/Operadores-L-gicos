// Exercícios: Condicionais e Operadores Lógicos (TypeScript)

// 1. Maior de três números
const x = 12, y = 25, z = 9;
if (x >= y && x >= z) console.log("X é o maior");
else if (y >= x && y >= z) console.log("Y é o maior");
else console.log("Z é o maior");

// 2. Faixa etária para evento
const idadeEvento = 65;
if (idadeEvento < 12) console.log("Infantil");
else if (idadeEvento <= 17) console.log("Juvenil");
else if (idadeEvento <= 59) console.log("Adulto");
else console.log("Idoso");

// 3. Múltiplo de 3 e 5
const num = 15;
if (num % 3 === 0 && num % 5 === 0) console.log("Múltiplo de 3 e 5");
else if (num % 3 === 0) console.log("Múltiplo de 3");
else if (num % 5 === 0) console.log("Múltiplo de 5");
else console.log("Não é múltiplo de 3 nem 5");

// 4. Verificar letra maiúscula
const letra = "A";
if (letra === letra.toUpperCase()) console.log("Maiúscula");
else console.log("Minúscula");

// 5. Cálculo de imposto simples
const salario = 1800;
if (salario > 2000) console.log(`Imposto: R$ ${(salario * 0.1).toFixed(2)}`);
else console.log("Isento");

// 6. Verificação de senha com nível
const senhaSeg: string = "abc123";
if (senhaSeg === "1234") console.log("Senha fraca");
else if (senhaSeg === "abc123") console.log("Senha média");
else console.log("Senha forte");

// 7. Positivo, par e múltiplo de 5
const numVerif = 10;
if (numVerif > 0 && numVerif % 2 === 0 && numVerif % 5 === 0)
  console.log("Positivo, par e múltiplo de 5");
else console.log("Não atende aos critérios");

// 8. Bônus por tempo de serviço
const anos = 5;
let bonus = 0;
if (anos < 1) bonus = 0;
else if (anos <= 3) bonus = 5;
else if (anos <= 6) bonus = 10;
else bonus = 15;
console.log(`Bônus: ${bonus}%`);

// 9. Tipo de triângulo
const A = 5, B = 5, C = 5;
if (A === B && B === C) console.log("Equilátero");
else if (A === B || A === C || B === C) console.log("Isósceles");
else console.log("Escaleno");

// 10. Divisibilidade múltipla
const numeroD = 8;
if (numeroD % 2 === 0) console.log("Divisível por 2");
else if (numeroD % 3 === 0) console.log("Divisível por 3");
else if (numeroD % 4 === 0) console.log("Divisível por 4");
else console.log("Não é divisível por 2, 3 ou 4");

// 11. Número primo (simplificado)
const numPrimo = 11;
if ((numPrimo <= 7 && numPrimo > 1) || (numPrimo % 2 !== 0 && numPrimo % 3 !== 0 && numPrimo % 5 !== 0 && numPrimo % 7 !== 0))
  console.log("Número primo (simplificado)");
else
  console.log("Não é primo");

// 12. Paridade e sinal
const valor = -4;
if (valor % 2 === 0 && valor > 0) console.log("Par positivo");
else if (valor % 2 === 0 && valor < 0) console.log("Par negativo");
else if (valor % 2 !== 0 && valor > 0) console.log("Ímpar positivo");
else console.log("Ímpar negativo");

// 13. Desconto progressivo
const compra = 350;
let desc = 0;
if (compra <= 100) desc = 0;
else if (compra <= 200) desc = 5;
else if (compra <= 500) desc = 10;
else desc = 15;
console.log(`Desconto de ${desc}%`);

// 14. Vogal ou consoante
const letra2 = "e";
if ("aeiouAEIOU".includes(letra2)) console.log("Vogal");
else console.log("Consoante");

// 15. Múltiplo de 4 e 6
const numM = 12;
if (numM % 4 === 0 && numM % 6 === 0)
  console.log("Múltiplo de 4 e 6");
else
  console.log("Não é múltiplo de ambos");

// 16. Multa de velocidade
const velocidade = 95;
if (velocidade <= 60) console.log("Sem multa");
else if (velocidade <= 80) console.log("Multa leve");
else if (velocidade <= 100) console.log("Multa média");
else console.log("Multa grave");

// 17. Ano do século
const anoAtual = 1999;
if (anoAtual >= 1901 && anoAtual <= 2000) console.log("Século XX");
else if (anoAtual >= 2001 && anoAtual <= 2100) console.log("Século XXI");
else console.log("Outro século");

// 18. Conceito de nota
const nota = 8.5;
if (nota >= 9) console.log("Excelente");
else if (nota >= 7) console.log("Bom");
else if (nota >= 5) console.log("Regular");
else console.log("Insuficiente");

// 19. Positivo e divisível por 7
const numeroPos = 14;
if (numeroPos > 0 && numeroPos % 7 === 0)
  console.log("Positivo e divisível por 7");
else
  console.log("Não atende aos critérios");

// 20. Idade para aposentadoria
const genero: string = "Mulher";
const idadeApos = 59;
if ((genero === "Homem" && idadeApos >= 65) || (genero === "Mulher" && idadeApos >= 60)) {
  console.log("Pode se aposentar");
} else {
  console.log("Não pode se aposentar");
}
