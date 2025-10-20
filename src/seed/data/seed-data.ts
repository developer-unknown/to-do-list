import * as bcrypt from "bcrypt";

export interface SeedTask {
    title: string,
    description: string,
    completed?: boolean;
}

export interface SeedUser {
    name: string,
    email: string,
    password: string,
}

export interface SeedData {
    tasks: SeedTask[],
    users: SeedUser[],
}

export const initialData: SeedData = {
    users: [
        {
            name: "Marcos Cardenas",
            email: "marcos@gmail.com",
            password: bcrypt.hashSync( "Marcos21", 10 ),
        },
        {
            name: "Fernando Herrera",
            email: "fernando@gmail.com",
            password: bcrypt.hashSync( "Fernando21", 10 ),
        },
    ],
    tasks: [
        {
            title: "Tarea 1: Estudiar TypeScript",
            description: "Leer la documentación oficial y hacer algunos ejercicios prácticos.",
        },
        {
            title: "Tarea 2: Implementar una API REST",
            description: "Crear una API sencilla usando Node.js y Express.",
            completed: true
        },
        {
            title: "Tarea 3: Revisar código",
            description: "Revisar y refactorizar el código de la última tarea del proyecto.",
        },
        {
            title: "Tarea 4: Hacer pruebas de integración",
            description: "Escribir pruebas para las rutas y controladores de la API.",
            completed: true
        },
        {
            title: "Tarea 5: Configurar base de datos",
            description: "Configurar MongoDB para almacenamiento de datos.",
        },
        {
            title: "Tarea 6: Desarrollar autenticación",
            description: "Implementar autenticación usando JWT y middleware.",
            completed: true
        },
        {
            title: "Tarea 7: Optimizar consultas a base de datos",
            description: "Asegurarse de que las consultas a MongoDB sean eficientes.",
        },
        {
            title: "Tarea 8: Crear documentación del proyecto",
            description: "Redactar la documentación de la API y su uso.",
        },
        {
            title: "Tarea 9: Agregar validaciones de entradas",
            description: "Validar los datos recibidos a través de los endpoints.",
            completed: true
        },
        {
            title: "Tarea 10: Implementar paginación en la API",
            description: "Agregar funcionalidad de paginación en las respuestas de la API.",
            completed: true
        },
        {
            title: "Tarea 11: Corregir errores en la UI",
            description: "Solucionar los errores visuales en la interfaz de usuario.",
        },
        {
            title: "Tarea 12: Desplegar a producción",
            description: "Hacer el despliegue de la aplicación en un servidor de producción.",
        }
    ],
};