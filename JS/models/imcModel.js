export class IMCCalculadora{
    constructor(peso,altura){
        this.peso= peso;
        this.altura= parseFloat(altura)
    }
    get isValid(){
        return !isNaN(this.peso) && !isNaN(this.altura) && this.altura > 0   
     }

     calcularIMC(){
        if(!this.isValid) return null;
        const imc = this.peso /(this.altura * this.altura);
        return imc.toFixed(1);
     }
     classificar(imc){
        const valor = parseFloat(imc);
        if(valor < 18.5) return 'Abaixo do Peso';
        if(valor < 25.0) return 'Peso Normal';
        if(valor < 30.0) return 'Sobrepeso';
        return 'Obesidade';
        
     }
}

