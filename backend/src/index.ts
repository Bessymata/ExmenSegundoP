import express, { Request, Response } from "express"
import { PrismaClient } from "@prisma/client"
import cors from "cors"

const app = express()
const prisma = new PrismaClient()

app.use(cors())
app.use(express.json())

// Obtener vehículos disponibles
app.get("/vehicles", async (req: Request, res: Response) => {
  try {

    const vehicles = await prisma.vehicle.findMany()

    res.json(vehicles)

  } catch (error) {
    res.status(500).json({ error: "Error al obtener vehículos" })
  }
})


// Crear vehículo
app.post("/vehicles", async (req: Request, res: Response) => {

  try {

    const { brand, model, year, priceDay } = req.body

    const vehicle = await prisma.vehicle.create({
      data: {
        brand,
        model,
        year: Number(year),
        priceDay: Number(priceDay),
        status: "Disponible"
      }
    })

    res.status(201).json(vehicle)

  } catch (error) {
    res.status(500).json({ error: "Error al crear vehículo" })
  }

})


// Crear alquiler
app.post("/rentals", async (req: Request, res: Response) => {
  try {

    const { vehicleId, startDate, endDate } = req.body

    // Buscar o crear cliente automático
    let client = await prisma.client.findFirst()

    if (!client) {
      client = await prisma.client.create({
        data: {
          name: "Cliente Demo",
          phone: "999999",
          email: "cliente@test.com",
          license: "ABC123"
        }
      })
    }

    const vehicle = await prisma.vehicle.findUnique({
      where: { id: Number(vehicleId) }
    })

    if (!vehicle) {
      return res.status(404).json({ error: "Vehículo no encontrado" })
    }

    if (vehicle.status === "Alquilado") {
      return res.status(400).json({ error: "Vehículo no disponible" })
    }

    const start = new Date(startDate)
    const end = new Date(endDate)

    const days =
      (end.getTime() - start.getTime()) /
      (1000 * 60 * 60 * 24)

    const total = days * vehicle.priceDay

    const rental = await prisma.rental.create({
      data: {
        vehicleId: Number(vehicleId),
        clientId: client.id,
        startDate: start,
        endDate: end,
        total
      }
    })

    await prisma.vehicle.update({
      where: { id: Number(vehicleId) },
      data: { status: "Alquilado" }
    })

    res.status(201).json(rental)

  } catch (error) {
    res.status(500).json({ error: "Error al registrar alquiler" })
  }
})

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000")
})