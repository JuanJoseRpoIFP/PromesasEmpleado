import {empleados} from "../../public/data/info.js"

export function getSalario(id){
    console.log("Se llama a la funcion getEmpleado")

    const promesa = new Promise((resolve,reject)=>{
        //Vamos a simular la latencia de una peticion añadiendo delay de setTimeout
        setTimeout(() => {
           const salario =salarios.find(e=>e.id ===id)?.salario

           if(salario){
                resolve(salario)
           }else{
            reject(`Empleado con id ${id} no tiene salario`)
           }
        }, 800);
    })

    return promesa
}