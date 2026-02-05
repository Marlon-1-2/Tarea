
export const Arreglo = () => {

  
    const sumarArreglo=(numeros: number[]): number=> {
  return numeros.reduce((acumulador, actual) => acumulador + actual, 0);
}


const valores = [1, 2, 3, 4, 5, 6];
console.log(sumarArreglo(valores)); // 21
  return (
    <div>
        <h3>Arreglo</h3>
        <span>La suma de los arreglos es: {sumarArreglo(valores)}</span>
    </div>
  )
}
