import { useEffect, useState } from "react"
import VehicleCard from "./components/VehicleCard"
import { getVehicles, createRental } from "./api"
import "./App.css"

function App() {

  const [vehicles, setVehicles] = useState<any[]>([])

  const [brand, setBrand] = useState("")
  const [model, setModel] = useState("")
  const [year, setYear] = useState("")
  const [priceDay, setPriceDay] = useState("")

  async function loadVehicles() {
    const data = await getVehicles()
    setVehicles(data)
  }

  useEffect(() => {
    loadVehicles()
  }, [])

  async function createVehicle(e: any) {

    e.preventDefault()

    if (!brand || !model || !year || !priceDay) {
      alert("Completa todos los campos")
      return
    }

    await fetch("http://localhost:3000/vehicles", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        brand,
        model,
        year: Number(year),
        priceDay: Number(priceDay)
      })
    })

    alert("Vehículo creado correctamente")

    setBrand("")
    setModel("")
    setYear("")
    setPriceDay("")

    loadVehicles()
  }

  async function handleRent(vehicleId: number) {

    await createRental({
      vehicleId,
      clientId: 1,
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 86400000).toISOString()
    })

    loadVehicles()
  }

  return (

    <div className="container">

      <h1 className="title">🚗 Sistema de Alquiler de Vehículos</h1>

      <div className="form-box">

        <h2>Registrar Vehículo</h2>

        <form className="vehicle-form" onSubmit={createVehicle}>

          <input
            type="text"
            placeholder="Marca"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
          />

          <input
            type="text"
            placeholder="Modelo"
            value={model}
            onChange={(e) => setModel(e.target.value)}
          />

          <input
            type="number"
            placeholder="Año"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          />

          <input
            type="number"
            placeholder="Precio por día"
            value={priceDay}
            onChange={(e) => setPriceDay(e.target.value)}
          />

          <button type="submit">
            Crear Vehículo
          </button>

        </form>

      </div>

      <h2>Catálogo de Vehículos</h2>

      <div className="vehicle-grid">

        {vehicles.map((v) => (

          <VehicleCard
            key={v.id}
            vehicle={v}
            onRent={handleRent}
          />

        ))}

      </div>

    </div>

  )
}

export default App