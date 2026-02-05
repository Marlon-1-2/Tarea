
export const Cuadrado = () => {
    
    const areaCuadrado = (lado: number): number => {
        return lado * lado;
    }

    
    console.log(areaCuadrado(7)); 

    return (
        <div>
            <h3>Area del Cuadrado</h3>

            <span>El area del cuadrado es: {areaCuadrado(10)}</span>
        </div>
    )
}
