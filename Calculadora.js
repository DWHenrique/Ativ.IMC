//Função
function calcularIMC(){

    //Entrada
    let Peso = document.getElementById("peso").value;
    let Altura = document.getElementById("altura").value;

    //Processamento
    let IMC = (Peso)/(Altura * Altura);

    //Saída
    document.getElementById("resultado").textContent = "Massa: " + IMC;

}