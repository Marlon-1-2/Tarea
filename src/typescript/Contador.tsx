import { useState } from "react";

export const Contador = () => {

    const [contador, setContador] = useState<number>(0);

    const cambiarContador =(numero:number):void => {
 
        setContador(contador+numero);
    }
    
  return (
    <div>
        <h3>Incrementador de 5 en 5</h3>
        <h3>Contador: <small>{contador}</small></h3>
        <button className="btn btn-primary"
            onClick={() => cambiarContador(5)}>+5</button>
        &nbsp;
        <button className="btn btn-primary"
        onClick={() => cambiarContador(-5)}>-5</button>
    </div>
  )
}
