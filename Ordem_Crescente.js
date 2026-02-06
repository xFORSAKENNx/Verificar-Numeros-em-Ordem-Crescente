/**
 * Função principal que recebe 3 argumentos e retorna em ordem crescente
 */
function ordenarTresNumeros(a, b, c) {
    let numeros = [a, b, c];
    return numeros.sort((x, y) => x - y);
}

/**
 * Função que faz a ponte entre o HTML e a lógica acima
 */
function executarOrdenacao() {
    // Captura os valores dos inputs
    let n1 = parseFloat(document.getElementById("num1").value);
    let n2 = parseFloat(document.getElementById("num2").value);
    let n3 = parseFloat(document.getElementById("num3").value);
    let campoResultado = document.getElementById("resultado");

    // Validação simples
    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
        campoResultado.innerText = "⚠️ Digite os três números.";
        return;
    }

    // Chama a função lógica e armazena o retorno
    let listaOrdenada = ordenarTresNumeros(n1, n2, n3);

    // Exibe na tela
    campoResultado.innerText = `Resultado: ${listaOrdenada.join(", ")}`;
}