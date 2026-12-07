import {calcularMediaAritmetica} from "../models/mediaModel.js";
import {obterValoresInputs, mostrarResultadoNaTela} from '../views/mediaView.js';

const botaoCalcular = document.getElementById('btn-calcular-media');

botaoCalcular.addEventListener('click', ()=>{
    const {n1,n2,n3} = obterValoresInputs();
    const mediaFinal = calcularMediaAritmetica(n1,n2,n3);
    mostrarResultadoNaTela(mediaFinal);
})
