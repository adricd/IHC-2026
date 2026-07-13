let contador= 202512349;

function AgregarAlumnos(){
    const tabla = document.getElementById("ReporteAlumnos").getElementsByTagName("tbody")[0];
    const nuevoAlumno = tabla.insertRow()

    nuevoAlumno.insertCell(0).textContent=contador;
    nuevoAlumno.insertCell(1).textContent="Nuevo Alumno";
    nuevoAlumno.insertCell(2).textContent="Ingenieria de Chistemas";
    nuevoAlumno.insertCell(3).textContent="10";

    contador++;

}