# Evaluación: CRUD en SvelteKit con JSONPlaceholder

## Descripción del Proyecto

Esta es una aplicación web desarrollada en SvelteKit que implementa operaciones CRUD (Create, Read, Update, Delete) sobre una lista de publicaciones utilizando la API de JSONPlaceholder.

## Características

- Listar Publicaciones: Muestra todas las publicaciones obtenidas de la API
- Crear Publicación: Formulario para agregar nuevas publicaciones
- Actualizar Publicación: Editar publicaciones existentes
- Eliminar Publicación: Remover publicaciones de la lista
- Validación: Campos obligatorios con mensajes de error
- Interfaz Responsive: Diseño adaptable a diferentes dispositivos
- Actualización en Tiempo Real: Cambios sin recarga completa de página

## Tecnologías Utilizadas

- SvelteKit
- JavaScript
- HTML5
- CSS3
- JSONPlaceholder API

## Estructura del Proyecto

evaluation-crud/
├── src/
│ ├── lib/
│ │ ├── server/
│ │ │ └── api.js # Cliente para JSONPlaceholder API
│ │ └── utils/
│ │ └── validation.js # Funciones de validación
│ ├── routes/
│ │ ├── +page.svelte # Componente principal de la página
│ │ └── +page.server.js # Lógica del servidor y Form Actions
│ └── app.html
├── static/
└── package.json


## Instalación y Configuración

### Prerrequisitos

- Node.js (versión 16 o superior)
- npm o yarn

### Pasos de Instalación

1. **Clonar el repositorio**
   
   bash
   git clone <url-del-repositorio>
   cd evaluation-crud

2. Instalar Dependencias con:
   
   npm install

3. Ejecutar en Modo Desarrollo con:

 npm run dev

4. Abrir en el Navegador: 

 http://localhost:5173

 Explicacion de la Estructua CRUD

 1. Read (Lectura) - Función Load
 Archivo: src/routes/+page.server.js 

 export async function load({ fetch }) {
    const posts = await jsonPlaceholderAPI.getPosts(fetch);
    return { posts: posts.slice(0, 10) };
}

La función load se ejecuta en el servidor y obtiene los datos de la API antes de renderizar la página.

2. Create (Creación) - Form Action

 Archivo: src/routes/+page.server.js
 
 export const actions = {
    create: async ({ request, fetch }) => {
        const formData = await request.formData();
        // Lógica de creación
        const newPost = await jsonPlaceholderAPI.createPost(postData, fetch);
        return { success: true, post: newPost };
    }
};

3. Update (Actualización) - Form Action

 update: async ({ request, fetch }) => {
    const formData = await request.formData();
    // Lógica de actualización
    const updatedPost = await jsonPlaceholderAPI.updatePost(id, postData, fetch);
    return { success: true, post: updatedPost };
}

4. Delete (Eliminación) - Form Action 

 delete: async ({ request, fetch }) => {
    const formData = await request.formData();
    // Lógica de eliminación
    await jsonPlaceholderAPI.deletePost(id, fetch);
    return { success: true, id: id };
}

1. Características Técnicas Implementadas

 Form Actions
·Sustituyen endpoints API tradicionales

·Manejan envíos de formularios nativos

·Procesan datos POST para mutaciones

2. use:enhance

·Mejora progresiva de formularios

·Evita recargas completas de página

· Actualización automática de la UI

Validación

·Validación en servidor con fail()

·Mensajes de error contextuales

·Validación de longitud mínima y máxima

Manejo de Estado

·Actualización reactiva de la lista

·Contador de publicaciones en tiempo real

·Estados de carga y error

API JSONPlaceholder

La aplicación utiliza la API de JSONPlaceholder (https://jsonplaceholder.typicode.com):

·GET /posts: Obtener todas las publicaciones

·POST /posts: Crear nueva publicación

·PUT /posts/{id}: Actualizar publicación existente

·DELETE /posts/{id}: Eliminar publicación

Nota: JSONPlaceholder es una API ficticia que no persiste cambios reales, pero simula correctamente las respuestas.

Consideraciones de Desarrollo

Validaciones Implementadas

·Campos obligatorios (título y cuerpo)

·Longitud mínima: título (3 caracteres), cuerpo (10 caracteres)

·Longitud máxima: título (200 caracteres), cuerpo (5000 caracteres)

·Manejo de errores de API

Mejoras de UX

·Indicadores de carga

·Mensajes de éxito/error

·Confirmaciones implícitas mediante actualización de UI

·Diseño responsive

Seguridad

·Validación en servidor (nunca solo en cliente)

·Sanitización de datos de entrada

·Manejo seguro de errores

AUTOR: Joseph Freites 
Asignatura: ISO
