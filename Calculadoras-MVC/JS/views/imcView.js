export class IMCView{
    constructor(){
        this.pesoInput= document.getElementById('peso');
        this.alturaInput=document.getElementById('altura');
        this.botaoCalcular = document.getElementById('btn-calcular-imc');
        this.campoResultado = document.getElementById('resultado');
    }
    
    getFormulario(){
        return {
            peso: this.pesoInput.value,
            altura:this.alturaInput.value
        };
    }
    exibirResultado(resultado,classificacao){
        if(!resultado){
            this.campoResultado.innnerHTMl= "Por favor, informe valores" 
            return;
        }
        this.campoResultado.innerHTML = `Seu IMC é <strong> ${resultado} </strong> - ${classificacao}`
    }

    bindCalcular(handler){
        this.botaoCalcular.addEventListener('click',handler);
    }

}