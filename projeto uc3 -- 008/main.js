function converter(){
 
    let valor = Number(document.getElementById("valor").value);
    let moeda = document.getElementById("moeda").value;
 
    let resultado = document.getElementById("resultado");
    let bandeira = document.getElementById("bandeira");
    let nomePais = document.getElementById("nomePais");
    let erro = document.getElementById("erro");
    let caixa = document.getElementById("valor");
 
    if(isNaN(valor) || valor <= 0){
        erro.innerHTML = "Digite um valor válido!";
        caixa.style.backgroundColor = "#ffb3b3";
        resultado.innerHTML = "";
        return;
    }
 
    erro.innerHTML = "";
    caixa.style.backgroundColor = "white";
 
    if(moeda == "dolar"){
 
        resultado.innerHTML = "US$ " + (valor/5.45).toFixed(2);
        nomePais.innerHTML = "Estados Unidos";
 
        bandeira.src =
        "https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg";
 
    }
 
    else if(moeda == "euro"){
 
        resultado.innerHTML = "€ " + (valor/6.25).toFixed(2);
        nomePais.innerHTML = "Europa";
 
        bandeira.src =
        "https://upload.wikimedia.org/wikipedia/commons/b/b7/Flag_of_Europe.svg";
 
    }
 
    else{
 
        resultado.innerHTML = "₺ " + (valor/0.14).toFixed(2);
        nomePais.innerHTML = "Turquia";
 
        bandeira.src =
        "https://upload.wikimedia.org/wikipedia/commons/b/b4/Flag_of_Turkey.svg";
 
    }
 
}