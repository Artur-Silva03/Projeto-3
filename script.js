function verificarNota() {
   
    let x = Number(document.getElementById("caixaNota").value);

    
    if (document.getElementById("caixaNota").value === "") {
        alert("Por favor, insere uma nota.");
        return; // 
    }

    if (x > 20 || x < 0) {
        alert("Valor Inválido");
    }
    else if (x >= 18) {
        alert("Muito Bom");
    }
    else if (x >= 14) {
        alert("Bom");
    }
    else if (x >= 10) {
        alert("Suficiente");
    }
    else {
        alert("Insuficiente, Reprovado");
    }
}
