let formulario = document.getElementById("formaIMC");

formulario.onsubmit = function () {
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;

    let imc = peso / (altura * altura);

    let texto = "";
    let clase = "";

    if (imc < 18.5) {
        texto = "Bajo peso";
        clase = "bajo";
    } else if (imc < 25) {
        texto = "Normal";
        clase = "normal";
    } else if (imc < 30) {
        texto = "Sobrepeso";
        clase = "sobrepeso";
    } else {
        texto = "Obesidad";
        clase = "obesidad";
    }

    let resultado = document.getElementById("resultado");
    resultado.innerHTML = "IMC: " + imc.toFixed(2) + "<br>Estado: " + texto;
    resultado.className = clase;

    return false;
};
