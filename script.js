// ---------- Elementos da página ----------
const visor = document.getElementById("valor");
const historico = document.getElementById("historico");
const teclas = document.querySelectorAll(".tecla");

// ---------- Estado da calculadora ----------
let valorAtual = "0";      // o que está no visor (texto)
let primeiroNumero = null; // n1 do seu exercício
let operador = null;       // "+", "-", "*", "/", "%", "**"
let novoNumero = true;     // true = o próximo dígito começa um número novo

const simbolos = { "+": "+", "-": "−", "*": "×", "/": "÷", "%": "%", "**": "^" };

// ---------- Funções ----------
function atualizarVisor() {
    visor.textContent = valorAtual.replace(".", ",");
}

// Mesma lógica if / else if do exercício 
function calcular(n1, n2, op) {
    let resultado;

    if (op === "+") {
        resultado = n1 + n2;
    } else if (op === "-") {
        resultado = n1 - n2;
    } else if (op === "*") {
        resultado = n1 * n2;
    } else if (op === "**") {
        resultado = n1 ** n2;
    } else if (op === "/" || op === "%") {
        if (n2 === 0) {
            return "Erro";
        }
        resultado = op === "/" ? n1 / n2 : n1 % n2;
    }

    // evita 0.1 + 0.2 = 0.30000000000000004
    return String(parseFloat(resultado.toFixed(10)));
}

function digitar(tecla) {
    if (valorAtual === "Erro") {
        valorAtual = "0";
        novoNumero = true;
    }

    if (novoNumero) {
        valorAtual = tecla === "." ? "0." : tecla;
        novoNumero = false;
    } else {
        if (tecla === "." && valorAtual.includes(".")) {
            return; // não deixa digitar duas vírgulas
        }
        valorAtual = valorAtual === "0" && tecla !== "." ? tecla : valorAtual + tecla;
    }
    atualizarVisor();
}

function executarCalculo() {
    const n2 = parseFloat(valorAtual);
    const resultado = calcular(primeiroNumero, n2, operador);

    historico.textContent =
        primeiroNumero + " " + simbolos[operador] + " " + n2 + " =";

    valorAtual = resultado;
    operador = null;
    novoNumero = true;
    atualizarVisor();
}

function escolherOperador(op) {
    if (valorAtual === "Erro") return;

    // Se já havia uma conta pendente (ex.: 2 + 3 +), resolve antes de seguir
    if (operador !== null && !novoNumero) {
        executarCalculo();
        if (valorAtual === "Erro") return;
    }

    primeiroNumero = parseFloat(valorAtual);
    operador = op;
    novoNumero = true;
    historico.textContent = primeiroNumero + " " + simbolos[op];
}

function igual() {
    if (operador === null || valorAtual === "Erro") return;
    executarCalculo();
}

function limpar() {
    valorAtual = "0";
    primeiroNumero = null;
    operador = null;
    novoNumero = true;
    historico.textContent = "";
    atualizarVisor();
}

function voltar() {
    if (novoNumero || valorAtual === "Erro") return;

    valorAtual = valorAtual.slice(0, -1);
    if (valorAtual === "" || valorAtual === "-") {
        valorAtual = "0";
    }
    atualizarVisor();
}

// ---------- Ligando os botões ----------
teclas.forEach(function (botao) {
    botao.addEventListener("click", function () {
        const { numero, operador: op, acao } = botao.dataset;

        if (numero !== undefined) {
            digitar(numero);
        } else if (op !== undefined) {
            escolherOperador(op);
        } else if (acao === "igual") {
            igual();
        } else if (acao === "limpar") {
            limpar();
        } else if (acao === "voltar") {
            voltar();
        }
    });
});

atualizarVisor();
