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
        return `Titulo: ${this.titulo}, Genero: ${this.genero}, año: ${this.anio}, estado: ${this.estado()}, duración de pelicula: ${this.duracionFormateada()} `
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
        return `Titulo: ${this.titulo}, Genero: ${this.genero}, Año: ${this.anio}, estado: ${this.estado()}, numero de temporadas ${this.temporadas}, total episodios ${this.totalEpisodios()} `
    }
}

let pelicula1 = new Pelicula("Orgullo y prejuicio", "Romantico", 1996, 94)
let pelicula2 = new Pelicula("IT", "Terror", 2006, 60)
let pelicula3 = new Pelicula("enredados", "infantil", 2003, 90)

let serie1 = new Serie("Stranger Things", "terror", 1996, 6)
let serie2 = new Serie("Malcom", "Comedia", 2006, 10)
let serie3 = new Serie("Breaking Bad", "accion", 2000, 20)

console.log(serie1.registrarEpisodiosPorTemporada(6))

console.log(pelicula1.ficha())
console.log(serie1.ficha())
console.log(serie1.retirar())
console.log(serie1.ficha())
let catalogo= [pelicula1,pelicula2, pelicula3, serie1, serie2, serie3]
console.log(serie1.retirar())
console.log(pelicula1.retirar())
let contadorActivo = 0
for (let i = 0; i < catalogo.length; i++) {
    const element = catalogo[i];
    console.log(element)
    if (element.disponible) {
        contadorActivo = contadorActivo + 1
    }

}
console.log("Cantidad de contenido disponible: " + contadorActivo)



