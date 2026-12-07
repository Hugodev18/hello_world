export function obterValoresInputs(){ //não é a lógica do calculo mas apens a ação de pegar inf do html
    return{
        n1:parseFloat(document.getElementById('nota1').value),
        n2:parseFloat(document.getElementById('nota2').value),
        n3:parseFloat(document.getElementById('nota3').value)
    }
}

export function mostrarResultadoNaTela(resultado){
    const campoResultado = document.getElementById('resultado')
    campoResultado.textContent= `A média é : ${resultado}`;
}