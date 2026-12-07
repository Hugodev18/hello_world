import  {IMCCalculadora} from  '../models/imcModel.js';
import {IMCView} from '../views/imcView.js';

class IMCController{
    constructor(view){
        this.view = view;
        this.view.bindCalcular(this.handleCalcular.bind(this));
    }

    handleCalcular(){
        const {peso,altura} = this.view.getFormulario();
        const calculadora = new IMCCalculadora(peso,altura);

        const resultado = calculadora.calcularIMC()
        const classificacao = calculadora.classificar(resultado);

        this.view.exibirResultado(resultado,classificacao);
        }
}

const app = new IMCController(new IMCView());