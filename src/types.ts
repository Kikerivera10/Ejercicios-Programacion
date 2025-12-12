// src/types.ts

// DOCUMENTACIÓN: Utilizamos 'enum' para definir un conjunto de constantes nombradas.
// Esto mejora la legibilidad del código al usar nombres descriptivos en lugar de cadenas o números.

/**
 * Enumeración para los géneros de películas.
 * Utilizamos nombres de géneros comunes.
 */
export enum GeneroPelicula {
    ACCION = "Acción",
    COMEDIA = "Comedia",
    DRAMA = "Drama",
    CIENCIA_FICCION = "Ciencia Ficción",
    TERROR = "Terror",
    DOCUMENTAL = "Documental"
}

/**
 * Enumeración para los países de origen de las películas.
 * Usamos un conjunto representativo de países.
 */
export enum PaisPelicula {
    USA = "Estados Unidos",
    CANADA = "Canadá",
    MEXICO = "México",
    ESPANA = "España",
    FRANCIA = "Francia",
    JAPON = "Japón",
    ARGENTINA = "Argentina"
}

// DOCUMENTACIÓN: Utilizamos 'interface' para definir la forma de un objeto,
// asegurando que todas las 'Pelicula' tengan exactamente las propiedades
// 'titulo', 'genero' (del tipo GeneroPelicula) y 'pais' (del tipo PaisPelicula).

/**
 * Interfaz que representa una Película.
 */
export interface Pelicula {
    titulo: string;
    genero: GeneroPelicula;
    pais: PaisPelicula;
}