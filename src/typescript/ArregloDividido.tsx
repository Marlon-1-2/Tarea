
export const ArregloDividido = () => {

const arreglo: number[] = [5,10,15,20,25,30,35,40,45,50];

const nuevoArreglo = arreglo.map((valor) => valor / 5);

console.log(nuevoArreglo);
// [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

  return (
    <div>
        <h3>ArregloDividido</h3>
        <span>Divir el siguiente arreglo para 5 : {arreglo.join(", ")}</span>
        <br />
        <span>El nuevo arreglo dividido para 5 es: </span>
        {nuevoArreglo.join(", ")}
    </div>
  )
}
