import {empleados} from "../../public/data/info.js"

export function getEmpleado(id){
    console.log("Se llama a la funcion getEmpleado")

    const promesa = new Promise((resolve,reject)=>{
        //Vamos a simular la latencia de una peticion añadiendo delay de setTimeout
        setTimeout(() => {
           const empleado =empleados.find(e=>e.id ===id)?.nombre

           if(empleado){
                resolve(empleado)
           }else{
            reject(`Empleado con id ${id} no existe`)
           }
        }, 800);
    })

    return promesa
}