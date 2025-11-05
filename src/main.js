import { getEmpleado } from "./services/getEmpleadoService.js";
import { getSalario } from "./services/getSalarioService.js";

const btn = document.getElementById("userNumber")
const salida = document.getElementById("usuarios")


function getIdFromButton(){
    console.log("llamada a la funcion de get id from button")

    const input = prompt("Introduce un numero de usuarios")
    const id = Number(input)

    if(Number.isNaN(id)){
        alert("No has introducido un numero ")
        return
    }
    return id
}

//Ejercicio 1
// async function findEmpleado(id){
//     console.log('llamada a la funcion fund empelado')
//     try {
//         const empleado = await getEmpleado(id);
//         console.log(empleado, 'empleado')
//         salida.textContent = `El empleado buscado es : ${empleado}`
//     } catch (error) {
//         salida.textContent = error;
//     }
// }

// //Ejercicio 2
// function findEmpleado(id){
//     console.log("LLamando a la funcion find empleado")

//     getEmpleado(id).then(function(empleado){
//         console.log("Promise resolve, paso a then ")
//         console.log(empleado,"empleado")
//         salida.textContent = `El empleado buscado es : ${empleado}`
//     })
//     .catch((error)=>{
//         console.log("Promise Rejectet, paso por el catch")
//         console.log(error,"error")
//         salida.textContent = error.message
//     })
// }

//Ejercicio 3
function findEmpleado(id){
    console.log("Llamada a la funcion find empleado")

    Promise.all([getEmpleado(id),getSalario(id)])
    .then(([empleado,salario])=>{
        console.log("Promise resolve, paso por el then")
        console.log(empleado,'empleado')
        console.log(salario,'salario')
        const p = document.createElement('p')
        p.textContent = `El empleado buscado es : ${empleado} con salario: ${salario}`
        salida.replaceChild(p)      
    })
    .catch((error)=>{
        console.log("Ingresando al catch")
        console.log(error, 'error')
        salida.textContent = error
    })
}       
btn.addEventListener("click",function(){
    console.log("Llamada a la funcion add event listener")

    try {
        const id = getIdFromButton()
        findEmpleado(id)
    } catch (error) {
        salida.textContent = error.message;
        
    }
})