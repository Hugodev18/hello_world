//A classe isola apenas o que importa.Sendo um calro exemplo de abtração 
export class TemperaturaCalculadora{
    constructor(celsius){
        //Encapsulamento: o valor (celsios) está guardado de forma segura .ele está protgido
        this.celsius = parseFloat(celsius);
    }//contructor

get isValid(){
    return !isNaN(this.celsius);
    //a regra de validação está escapsulada/protegida
}

converterParaFahrenheit(){
    //Formula também está escapsulada/protegida
    if(!this.isValid) return null;
    const fahrenheit = (this.celsius * 9)/5+32
    return fahrenheit.toFixed(1)
}


}//class