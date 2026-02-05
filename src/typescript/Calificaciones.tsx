
export const Calificaciones = () => {
    const alumnos = [
        {
            name: "Viviana",
            edad: 19,
            calificacion: 10,
        },
        {
            name: "Wendy",
            edad: 20,
            calificacion: 5,
        },
        {
            name: "Gerson",
            edad: 18,
            calificacion: 9,
        },
    ];

    const calcularPromedio = (
        alumnos: { name: string; edad: number; calificacion: number }[]
    ): number => {
        const suma = alumnos.reduce(
            (total, alumno) => total + alumno.calificacion,
            0
        );
        return suma / alumnos.length;
    }


    console.log(calcularPromedio(alumnos));

    return (
        <div>
            <h3>Calificaciones</h3>
            <span>El promedio de las calificaciones es: {calcularPromedio(alumnos)}</span>
        </div>
    )
}
