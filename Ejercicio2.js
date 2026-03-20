class Contenido{
    constructor(titulo, genero, anio){
        this.titulo = titulo
        this.genero = genero
        this.anio = anio
        this.disponible = true
    }

    ficha(){
        return `Titulo: ${this.titulo} Genero:  ${this.genero} cargo ${this.anio} `
    }

    retirar() {
        this.disponible = false
        return "Contenido no disponible"
    }

    estado(){
        if (this.disponible) {
            return "Contenido disponible"
        }
        else{
            return "Contenido retirado"
        }
    }
}

class Pelicula extends Contenido {
    constructor(titulo, genero, anio, duracion){
        super(titulo, genero, anio)
        this.duracion = duracion
    }

    duracionFormateada(){
        const horas = Math.floor(this.duracion / 60);
        const mins = this.duracion % 60;

        return ` ${horas}h y ${mins}min`
    }
    
    ficha(){
        return `Titulo: ${this.titulo} Genero: ${this.genero} anio ${this.anio} duración de pelicula: ${this.duracionFormateada()} `
    }
}

class Serie extends Contenido{
    constructor(titulo, genero, anio, temporadas){
        super(titulo, genero, anio)
        this.temporadas = temporadas
        this.episodiosPorTemporadas = 0
    }

    registrarEpisodiosPorTemporada(cantidad){
        return this.episodiosPorTemporadas = cantidad
    }

    totalEpisodios(){
        const totalEpisodio= this.temporadas * this.episodiosPorTemporadas
        return `Total episodios es: ${totalEpisodio}`
    }

     ficha(){
        return `Titulo: ${this.titulo} Genero: ${this.genero} Año: ${this.anio} numero de temporadas ${this.temporadas} total episodios ${this.totalEpisodios()} `
    }
}

let pelicula1 = new Pelicula("Orgullo y prejuicio", "Romantico", 1996, 94)
let pelicula2 = new Pelicula("IT", "Terror", 2006, 60)

let serie1 = new Serie("Stranger Things", "terror", 1996, 6)
let serie2 = new Serie("Malcom", "Comedia", 2006, 10)

console.log(serie1.registrarEpisodiosPorTemporada(6))

console.log(pelicula1.ficha())
console.log(serie1.ficha())

