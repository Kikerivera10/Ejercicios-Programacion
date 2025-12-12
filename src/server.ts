// src/server.ts

import express, { Request, Response } from 'express';
// Importamos las enumeraciones y la interfaz definidas para el Ejercicio 2
import { GeneroPelicula, PaisPelicula, Pelicula } from './types';
import path from 'path';

// DOCUMENTACIÓN: Inicializamos la aplicación Express. Express gestiona el enrutamiento
// y el manejo de solicitudes HTTP.
const app = express();
const port = 3000;

// Middleware para servir archivos estáticos (CSS, JS) desde la carpeta 'public'
// DOCUMENTACIÓN: Esto permite que los archivos como 'style.css' sean accesibles desde
// el navegador a través de rutas como '/style.css'.
app.use(express.static(path.join(__dirname, 'public')));

// Middleware para analizar cuerpos de solicitud codificados en URL (formularios)
// DOCUMENTACIÓN: Es crucial para poder acceder a los datos enviados desde los formularios HTML
// a través de 'req.body'. El 'extended: true' permite objetos y arrays complejos.
app.use(express.urlencoded({ extended: true }));

// --- [ Ejercicio 1: Animal Favorito - Solicitud de Nombre ] ---

// DOCUMENTACIÓN: Definimos la ruta principal ('/') que mostrará el formulario inicial.
// Esto es la 'vista 1' del requerimiento.
app.get('/', (req: Request, res: Response) => {
    // Usamos 'sendFile' para servir la página HTML que contiene el formulario.
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// DOCUMENTACIÓN: Definimos la ruta POST a donde el formulario enviará los datos.
// Es el 'interceptor' que procesa la entrada y 'recarga' la 'vista 2'.
app.post('/mostrar-animal', (req: Request, res: Response) => {
    // Interceptamos y extraemos el valor del campo 'animal' del cuerpo de la solicitud (req.body)
    const animalFavorito = req.body.animal || 'ninguno especificado';
    
    // Almacenamos el nombre del animal en una query string para pasarlo a la siguiente vista
    // y redirigimos (recargamos otra página).
    // NOTA: En este caso, 'res.redirect' es la forma más limpia de 'interceptar y recargar otra página'.
    res.redirect(`/animal?nombre=${encodeURIComponent(animalFavorito)}`);
});

// DOCUMENTACIÓN: Definimos la ruta final '/animal' que mostrará el resultado.
// Esto es la 'vista 2' del requerimiento. El nombre del animal se pasa por la query string.
app.get('/animal', (req: Request, res: Response) => {
    // Recuperamos el nombre del animal de los parámetros de la URL (query string)
    const animal = req.query.nombre || 'Desconocido';

    // DOCUMENTACIÓN: Construimos la ruta ABSOLUTA completa al archivo. 
    // Cuando se usa una ruta absoluta, NO se necesita la opción 'root'.
    const filePath = path.join(__dirname, 'views', 'animal.html');

    // Enviamos el HTML que mostrará el nombre, usando solo la ruta absoluta.
    res.sendFile(filePath, (err) => {
        // Manejo de errores básico si el archivo no existe
        if (err) {
            console.error('Error al enviar animal.html:', err);
            // Asegúrate de enviar un código de estado de error
            res.status(500).send('Error interno del servidor');
        } else {
            // El cliente (JS en animal.html) leerá el query string para mostrar el nombre.
            console.log(`Animal favorito interceptado y mostrado: ${animal}`);
        }
    });
});


// --- [ Ejercicio 2: Películas con TypeScript Enumerations ] ---

// DOCUMENTACIÓN: Creamos un array de objetos (del tipo 'Pelicula' definido en types.ts)
// para demostrar el uso de las enumeraciones de TypeScript.

const peliculas: Pelicula[] = [
    {
        titulo: "El Viaje de Chihiro",
        // La línea comentada de ejemplo causó el conflicto y el error TS2339 y TS1117:
        // genero: GeneroPelicula.FANTASIA, 
        // Corrección:
        genero: GeneroPelicula.ACCION, // Elegimos un género válido de la enumeración
        pais: PaisPelicula.JAPON
    },
    {
        titulo: "Roma",
        genero: GeneroPelicula.DRAMA,
        pais: PaisPelicula.MEXICO
    },
    {
        titulo: "Volver",
        genero: GeneroPelicula.DRAMA,
        pais: PaisPelicula.ESPANA
    }
];

// DOCUMENTACIÓN: Definimos la ruta para mostrar la lista de películas.
app.get('/peliculas', (req: Request, res: Response) => {
    // La plantilla HTML de peliculas.html debe ser capaz de renderizar los datos.
    // Como estamos usando HTML estático simple (sin motor de plantillas),
    // vamos a generar el HTML de la lista aquí y enviarlo como una respuesta.
    
    // Mapeamos el array de películas a un array de cadenas HTML (<li>)
    const listaHtml = peliculas.map(p => 
        `<li><strong>Título:</strong> ${p.titulo} | <strong>Género:</strong> ${p.genero} | <strong>País:</strong> ${p.pais}</li>`
    ).join(''); // Unimos todos los <li> en una sola cadena.

    // Leemos la plantilla peliculas.html y sustituimos un marcador de posición (no es un motor de plantillas)
    // Para simplificar, vamos a enviar el HTML directamente con el contenido inyectado.
    
    const htmlResponse = `
                <!DOCTYPE html>
        <html lang="es">

        <head>
            <meta charset="UTF-8">
            <title>Ejercicio 2: Películas</title>
            <link rel="stylesheet" href="/style.css">
        </head>

        <body>
            <div class="contenedor_peliculas">
                <h1>Películas con Tipos Enumerados de TypeScript</h1>
                <ul>
                    ${listaHtml}
                </ul>
                <p><a href="/">Volver al Ejercicio 1</a></p>
            </div>
        </body>

        </html>
    `;

    res.send(htmlResponse);
});


// --- [ Inicio del Servidor ] ---

// DOCUMENTACIÓN: La aplicación comienza a escuchar solicitudes en el puerto especificado.
app.listen(port, () => {
    console.log(`Servidor Express corriendo en http://localhost:${port}`);
    console.log(`- Ejercicio 1 (Animal): http://localhost:${port}/`);
    console.log(`- Ejercicio 2 (Peliculas): http://localhost:${port}/peliculas`);
});