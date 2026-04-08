const express = require("express")
const app = express()
const cors = require("cors")
const data = require("./data/cartelera.json")

app.use(cors()) // 🔥 ESTA LÍNEA ARREGLA TODO

const PORT = 3000

// home
app.get("/", (req, res) => {
  res.send("API Cines 🎬")
})

// todos los cines
app.get("/cines", (req, res) => {
  res.json(data.cines)
})

// cine por id
app.get("/cines/:id", (req, res) => {

  const id = parseInt(req.params.id)

  const cine = data.cines.find(c => c.id === id)

  if (!cine) {
    return res.status(404).json({ error: "Cine no encontrado" })
  }

  res.json(cine)
})

// películas de un cine
app.get("/cines/:id/peliculas", (req, res) => {

  const id = parseInt(req.params.id)

  const cine = data.cines.find(c => c.id === id)

  res.json(cine?.peliculas || [])
})

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`)
})