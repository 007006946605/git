function minhaFuncao(){
    document.write("Olá São Lucas!");
    document.write("<br><a href='index.html'>Voltar</a>");
}
function perguntar() {
    let nome = prompt("Qual é o seu nome?");
    document.getElementById("res1").innerHTML = "seu nome é: " + nome;
}
function mostrarTexto() {
    let texto = document.getElementById("entrada").value;
    document.getElementById("res2").innerHTML = "você escreveu " + texto;
}
function somar() {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    if (isNaN(num1) || isNaN(num2)) {
        alert("Por favor, insira números válidos.");
     } else {}
     let resultado = num1 + num2;
    document.getElementById("res3").innerHTML = num1 +"+" + num2 + "=" + resultado;
     }
function calcularMedia() {
    let nota1 = parseFloat(document.getElementById("nota1").value);
    let nota2 = parseFloat(document.getElementById("nota2").value);
    let nota3 = parseFloat(document.getElementById("nota3").value);
    if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
        alert("Por favor, insira números válidos para as notas.");
        return;
    }
    let media = (nota1 + nota2 + nota3) / 3;
    document.getElementById("res4").innerHTML = "A média é: " + media.toFixed(2);
}
function converterDolar() {
    let valorReais = parseFloat(document.getElementById("valorReais").value);
    let cotacao = parseFloat(document.getElementById("cotacao").value);
    if (isNaN(valorReais) || isNaN(cotacao) || cotacao <= 0) {
        alert("Por favor, insira números válidos. A cotação deve ser maior que zero.");
        return;
    }
    let valorDolar = valorReais / cotacao;
    document.getElementById("res5").innerHTML = "Valor em Dólar: $" + valorDolar.toFixed(2);
}
function calcularArea() {
    let altura = parseFloat(document.getElementById("altura").value);
    let largura = parseFloat(document.getElementById("largura").value);
    if (isNaN(altura) || isNaN(largura) || altura <= 0 || largura <= 0) {
        alert("Por favor, insira números válidos maiores que zero para altura e largura.");
        return;
    }
    let area = altura * largura;
    document.getElementById("res6").innerHTML = "Área total: " + area + " m²";
}
function mostrarVizinhos() {
    let numero = parseInt(document.getElementById("numero").value);
    if (isNaN(numero)) {
        alert("Por favor, insira um número válido.");
        return;
    }
    let antecessor = numero - 1;
    let sucessor = numero + 1;
    document.getElementById("res7").innerHTML = antecessor + " " + numero + " " + sucessor;
}
function verificarParImpar() {
    let numero = parseInt(document.getElementById("numeroParImpar").value);
    if (isNaN(numero)) {
        alert("Por favor, insira um número válido.");
        return;
    }
    let resultado = (numero % 2 === 0) ? "Par" : "Ímpar";
    document.getElementById("res8").innerHTML = "O número " + numero + " é " + resultado + ".";
}
function verificarVelocidade() {
    let velocidade = parseFloat(document.getElementById("velocidade").value);
    if (isNaN(velocidade) || velocidade < 0) {
        alert("Por favor, insira uma velocidade válida (número positivo).");
        return;
    }
    let mensagem;
    if (velocidade > 120) {
        mensagem = "INFRAÇÃO GRAVÍSSIMA!";
    } else if (velocidade > 80) {
        mensagem = "MULTADO!";
    } else {
        mensagem = "Velocidade dentro do limite.";
    }
    document.getElementById("res9").innerHTML = mensagem;
}
function verificarIdade() {
    let anoNascimento = parseInt(document.getElementById("anoNascimento").value);
    let anoAtual = parseInt(document.getElementById("anoAtual").value);
    if (isNaN(anoNascimento) || isNaN(anoAtual) || anoNascimento > anoAtual) {
        alert("Por favor, insira anos válidos. O ano de nascimento deve ser menor ou igual ao ano atual.");
        return;
    }
    let idade = anoAtual - anoNascimento;
    let mensagem = (idade >= 18) ? "Você já pode dirigir!" : "Você ainda não tem idade para dirigir.";
    document.getElementById("res10").innerHTML = "Idade: " + idade + " anos. " + mensagem;
}
function calcularIMC() {
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("alturaIMC").value);
    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        alert("Por favor, insira valores válidos maiores que zero para peso e altura.");
        return;
    }
    let imc = peso / (altura * altura);
    let mensagem = (imc < 25) ? "Você está no peso ideal." : "Atenção: Você está acima do peso ideal.";
    document.getElementById("res11").innerHTML = "IMC: " + imc.toFixed(2) + ". " + mensagem;
}
function calcularDesconto() {
    let valorCompra = parseFloat(document.getElementById("valorCompra").value);
    if (isNaN(valorCompra) || valorCompra <= 0) {
        alert("Por favor, insira um valor válido maior que zero.");
        return;
    }
    let desconto = (valorCompra > 500) ? 15 : 5;
    let valorFinal = valorCompra * (1 - desconto / 100);
    document.getElementById("res12").innerHTML = "O valor final da sua compra é R$ " + valorFinal.toFixed(2) + ".";
}
function compararNumeros() {
    let num1 = parseFloat(document.getElementById("numComp1").value);
    let num2 = parseFloat(document.getElementById("numComp2").value);
    if (isNaN(num1) || isNaN(num2)) {
        alert("Por favor, insira números válidos.");
        return;
    }
    if (num1 === num2) {
        alert("Os números devem ser diferentes.");
        return;
    }
    let maior, menor;
    if (num1 > num2) {
        maior = num1;
        menor = num2;
    } else {
        maior = num2;
        menor = num1;
    }
    document.getElementById("res13").innerHTML = "O número " + maior + " é maior que o número " + menor + ".";
}