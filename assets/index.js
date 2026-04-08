
console.log("JS funcionando 🚀")

async function renderPeliculas() {
  try {
    const contenedor = document.getElementById("contenedor-peliculas")

    if (!contenedor) {
      console.error("No existe el contenedor ❌")
      return
    }

    const res = await fetch("http://localhost:3000/cines")

    if (!res.ok) {
      throw new Error("Error en la API")
    }

    const cines = await res.json()
    console.log("Datos:", cines)

    contenedor.innerHTML = ""

    cines.forEach(cine => {
      cine.peliculas.forEach(pelicula => {

        const card = document.createElement("div")
        card.classList.add("movie-card")

        card.innerHTML = `
          <h3>${pelicula.titulo}</h3>
          <div>
            ${pelicula.horarios.map(h => `<span>${h}</span>`).join("")}
          </div>
        `

        contenedor.appendChild(card)
      })
    })

  } catch (error) {
    console.error("ERROR:", error)
  }
}

renderPeliculas()