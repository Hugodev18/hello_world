export class TemperaturaView{
    constructor(){

        this.celsiusInput = document.getElementById('celsius');
        this.botaoconverter = document.getElementById('btn-calcular-temp');
        this.campoResultado = document.getElementById('resultado');
    }

    getFormulario(){
        return{
             celsius: this.celsiusInput.value
        }
       
    };

    exibirResultado(resultado){
        if(resultado === null){
            this.campoResultado.innerHTML= "Por favor informe valor válido";
            this.campoResultado.style.color= "red";
            return;
        }
        this.campoResultado.innerHTML= `<strong> ${resultado} °F  </strong>`
    }

    bindConverter(handler){
       this.botaoconverter.addEventListener('click', handler);

       
    }
}