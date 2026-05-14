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
        return;
    }
    let resultado = num1 + num2;
    document.getElementById("res3").innerHTML = num1 + " + " + num2 + " = " + resultado;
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

// Exercícios 16-35
function classificarTriangulo() {
    const lado1 = parseFloat(document.getElementById('lado1').value);
    const lado2 = parseFloat(document.getElementById('lado2').value);
    const lado3 = parseFloat(document.getElementById('lado3').value);
    const resultado = document.getElementById('res14');

    if (isNaN(lado1) || isNaN(lado2) || isNaN(lado3) || lado1 <= 0 || lado2 <= 0 || lado3 <= 0) {
        resultado.innerHTML = "Por favor, digite valores válidos maiores que zero.";
        return;
    }

    if (lado1 + lado2 > lado3 && lado1 + lado3 > lado2 && lado2 + lado3 > lado1) {
        if (lado1 === lado2 && lado2 === lado3) {
            resultado.innerHTML = "O triângulo é Equilátero (todos os lados iguais).";
        } else if (lado1 === lado2 || lado1 === lado3 || lado2 === lado3) {
            resultado.innerHTML = "O triângulo é Isósceles (dois lados iguais).";
        } else {
            resultado.innerHTML = "O triângulo é Escaleno (todos os lados diferentes).";
        }
    } else {
        resultado.innerHTML = "Os valores não formam um triângulo válido.";
    }
}

function escolherBebida() {
    const opcao = document.getElementById('bebida').value;
    const resultado = document.getElementById('res15');

    switch (opcao) {
        case '1':
            resultado.innerHTML = "Você escolheu Suco.";
            break;
        case '2':
            resultado.innerHTML = "Você escolheu Refrigerante.";
            break;
        case '3':
            resultado.innerHTML = "Você escolheu Água.";
            break;
        default:
            resultado.innerHTML = "Opção inválida. Selecione uma bebida.";
    }
}

function verificarLetra() {
    const letra = document.getElementById('letra').value.toLowerCase();
    const resultado = document.getElementById('res16');

    if (letra.length !== 1 || !/[a-z]/.test(letra)) {
        resultado.innerHTML = "Por favor, digite uma letra válida.";
        return;
    }

    const vogais = ['a', 'e', 'i', 'o', 'u'];
    if (vogais.includes(letra)) {
        resultado.innerHTML = "A letra é uma VOGAL.";
    } else {
        resultado.innerHTML = "A letra é uma CONSOANTE.";
    }
}

function calcularSimples() {
    const num1 = parseFloat(document.getElementById('numCalc1').value);
    const num2 = parseFloat(document.getElementById('numCalc2').value);
    const operacao = document.getElementById('operacao').value;
    const resultado = document.getElementById('res17');

    if (isNaN(num1) || isNaN(num2)) {
        resultado.innerHTML = "Por favor, digite números válidos.";
        return;
    }

    let res;
    switch (operacao) {
        case '+':
            res = num1 + num2;
            break;
        case '-':
            res = num1 - num2;
            break;
        case '*':
            res = num1 * num2;
            break;
        case '/':
            if (num2 === 0) {
                resultado.innerHTML = "Divisão por zero não é permitida.";
                return;
            }
            res = num1 / num2;
            break;
        default:
            resultado.innerHTML = "Operação inválida.";
            return;
    }
    resultado.innerHTML = `Resultado: ${res}`;
}

function converterMoeda() {
    const valor = parseFloat(document.getElementById('valorMoeda').value);
    const moeda = document.getElementById('moeda').value;
    const resultado = document.getElementById('res18');

    if (isNaN(valor) || valor < 0) {
        resultado.innerHTML = "Por favor, digite um valor válido.";
        return;
    }

    let convertido;
    switch (moeda) {
        case '1': // Dólar
            convertido = valor / 5.0;
            resultado.innerHTML = `Valor convertido: US$ ${convertido.toFixed(2)}`;
            break;
        case '2': // Euro
            convertido = valor / 6.0;
            resultado.innerHTML = `Valor convertido: € ${convertido.toFixed(2)}`;
            break;
        case '3': // Peso Argentino
            convertido = valor / 0.05;
            resultado.innerHTML = `Valor convertido: ARS ${convertido.toFixed(2)}`;
            break;
        default:
            resultado.innerHTML = "Selecione uma moeda.";
    }
}

function contarProgressiva() {
    const resultado = document.getElementById('res19');
    resultado.innerHTML = '';
    for (let i = 1; i <= 50; i++) {
        resultado.innerHTML += i + ' ';
    }
}

function mostrarTabuada() {
    const numero = parseInt(document.getElementById('numeroTabuada').value);
    const resultado = document.getElementById('res20');

    if (isNaN(numero)) {
        resultado.innerHTML = "Por favor, digite um número válido.";
        return;
    }

    resultado.innerHTML = '';
    for (let i = 1; i <= 10; i++) {
        resultado.innerHTML += `${numero} x ${i} = ${numero * i}<br>`;
    }
}

function somarNumeros() {
    const nums = [];
    for (let i = 1; i <= 5; i++) {
        const val = parseFloat(document.getElementById(`numSum${i}`).value);
        if (isNaN(val)) {
            document.getElementById('res21').innerHTML = "Por favor, digite números válidos.";
            return;
        }
        nums.push(val);
    }
    const soma = nums.reduce((a, b) => a + b, 0);
    document.getElementById('res21').innerHTML = `Soma total: ${soma}`;
}

function mostrarPares() {
    const resultado = document.getElementById('res22');
    resultado.innerHTML = '';
    for (let i = 2; i <= 100; i += 2) {
        resultado.innerHTML += i + ' ';
    }
}

function calcularFatorial() {
    const numero = parseInt(document.getElementById('numeroFatorial').value);
    const resultado = document.getElementById('res23');

    if (isNaN(numero) || numero < 0) {
        resultado.innerHTML = "Por favor, digite um número inteiro não negativo.";
        return;
    }

    let fatorial = 1;
    for (let i = 1; i <= numero; i++) {
        fatorial *= i;
    }
    resultado.innerHTML = `Fatorial de ${numero} é ${fatorial}`;
}

function validarNota() {
    let nota;
    while (true) {
        nota = parseFloat(prompt("Digite uma nota entre 0 e 10:"));
        if (!isNaN(nota) && nota >= 0 && nota <= 10) {
            break;
        }
        alert("Nota inválida. Digite um valor entre 0 e 10.");
    }
    document.getElementById('res24').innerHTML = `Nota válida inserida: ${nota}`;
}

function calcularMediaIdades() {
    let soma = 0;
    let count = 0;
    let idade;
    while (true) {
        idade = parseInt(prompt("Digite a idade (0 para parar):"));
        if (idade === 0) break;
        if (!isNaN(idade) && idade > 0) {
            soma += idade;
            count++;
        } else {
            alert("Idade inválida. Digite um número positivo.");
        }
    }
    if (count > 0) {
        const media = soma / count;
        document.getElementById('res25').innerHTML = `Média de idade: ${media.toFixed(2)}`;
    } else {
        document.getElementById('res25').innerHTML = "Nenhuma idade válida inserida.";
    }
}

function mostrarNomes() {
    const nomes = ['João', 'Maria', 'Pedro', 'Ana', 'Carlos'];
    const resultado = document.getElementById('res26');
    resultado.innerHTML = '';
    nomes.forEach(nome => {
        resultado.innerHTML += nome + '<br>';
    });
}

function encontrarMaior() {
    const nums = [];
    for (let i = 1; i <= 10; i++) {
        const val = parseFloat(document.getElementById(`numMaior${i}`).value);
        if (isNaN(val)) {
            document.getElementById('res27').innerHTML = "Por favor, digite números válidos.";
            return;
        }
        nums.push(val);
    }
    const maior = Math.max(...nums);
    document.getElementById('res27').innerHTML = `Maior número: ${maior}`;
}

function inverterOrdem() {
    const nums = [];
    for (let i = 1; i <= 5; i++) {
        const val = parseFloat(document.getElementById(`numInv${i}`).value);
        if (isNaN(val)) {
            document.getElementById('res28').innerHTML = "Por favor, digite números válidos.";
            return;
        }
        nums.push(val);
    }
    nums.reverse();
    document.getElementById('res28').innerHTML = `Ordem inversa: ${nums.join(', ')}`;
}

function verificarNome() {
    const nome = document.getElementById('nomeBusca').value.trim();
    const resultado = document.getElementById('res29');

    if (nome === '') {
        resultado.innerHTML = "Por favor, digite um nome.";
        return;
    }

    const nomes = ['João', 'Maria', 'Pedro', 'Ana', 'Carlos'];
    if (nomes.includes(nome)) {
        resultado.innerHTML = "O nome está presente na lista.";
    } else {
        resultado.innerHTML = "O nome não está presente na lista.";
    }
}

function filtrarNotas() {
    const notas = [5.5, 7.2, 8.0, 6.5, 9.0, 4.0, 7.5, 8.5, 6.0, 7.8];
    const acimaMedia = notas.filter(nota => nota >= 7.0).length;
    document.getElementById('res30').innerHTML = `Notas acima da média: ${acimaMedia}`;
}

function verificarLogin() {
    const login = document.getElementById('login').value.trim();
    const resultado = document.getElementById('res31');

    if (login === '') {
        resultado.innerHTML = "Por favor, digite um login.";
        return;
    }

    const usuarios = ['admin', 'user1', 'user2'];
    if (usuarios.includes(login)) {
        resultado.innerHTML = "Acesso Liberado.";
    } else {
        resultado.innerHTML = "Acesso Negado.";
    }
}

function calcularVendas() {
    const vendas = [1000, 1200, 800, 1500, 1100, 1300, 900, 1400, 1600, 1250, 1350, 1450];
    const total = vendas.reduce((a, b) => a + b, 0);
    const media = total / vendas.length;
    document.getElementById('res32').innerHTML = `Total vendido: R$ ${total.toFixed(2)}<br>Média mensal: R$ ${media.toFixed(2)}`;
}

function cadastrarItens() {
    const produtos = [];
    const precos = [];
    for (let i = 1; i <= 3; i++) {
        const produto = prompt(`Digite o nome do produto ${i}:`);
        const preco = parseFloat(prompt(`Digite o preço do produto ${i}:`));
        if (produto && !isNaN(preco) && preco >= 0) {
            produtos.push(produto);
            precos.push(preco);
        } else {
            alert("Dados inválidos. Tente novamente.");
            i--;
        }
    }
    let nota = "Nota Fiscal:<br>";
    let total = 0;
    for (let i = 0; i < produtos.length; i++) {
        nota += `${produtos[i]} - R$ ${precos[i].toFixed(2)}<br>`;
        total += precos[i];
    }
    nota += `Total: R$ ${total.toFixed(2)}`;
    document.getElementById('res33').innerHTML = nota;
}