//JS CREA EL ARRAY//

let lista=[]

//JS MUESTRA MENSAJE AL USUARIO//

window.alert("Ingrese 5 números, por favor.")

//JS EJECUTA EL FOR PARA PEDIR LOS NÚMEROS//
for (let i=0; i<5;i++) {
    let contador=i+1; //defino contador//
    var num = parseFloat(prompt("Ingrese el número "+ contador + ":"));
    lista.push(num);
}
//EN CADA VUELTA PIDE: 1) prompt 2) usuario escribe número 3) JS convierte el dato con parseFloat() 4)JS lo guarda como lista con lista.push(num).

//JS ORDENA EL ARRAY//
do{
    n=0;
    for (let i=1; i<lista.length; i++)

        if (lista[i-1]>lista[i]){
            temp=lista[i-1];
            lista[i-1]=lista[i];
            lista[i]=temp;
            n=i;
        }

} while (n!=0);

if (lista[0]==lista[lista.length-1]){
    document.write("los 5 números son iguales, elige otros");
}

else{//Agregué este para probar las fórmulas de más arriba//
    let suma = 0;
    for ( let i = 0; i < lista.length; i++) {
        suma = suma + lista[i];
    }
    let promedio = suma/lista.length;

    document.write("El menor de los números que ingresaste es " + lista[0]);
    document.write("<br/> El mayor de los números que ingresaste es " + lista[lista.length-1]);
    //Le puse promedio y dos decimales//
    document.write("<br/> El promedio de todos los números es " + promedio.toFixed(2));



}
