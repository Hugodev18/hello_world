import{TemperaturaCalculadora} from "../models/temperaturaModel.js"
import{TemperaturaView} from "../views/temperaturaView.js"

class TemperaturaController{
    constructor(view){
        this.view = view;
        this.view.bindConverter(this.handlerConverter.bind(this));
    }

    handlerConverter(){
        const {celsius} = this.view.getFormulario();

        const calculadora = new TemperaturaCalculadora(celsius);

        const resultadoFah = calculadora.converterParaFahrenheit();
            this.view.exibirResultado(resultadoFah);
    }
}

const app = new TemperaturaController(new TemperaturaView());
//iniciar a aplicação
    