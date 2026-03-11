type Props = {
  vehicle: any
  onRent: (id: number) => void
}

export default function VehicleCard({ vehicle, onRent }: Props) {

  return (

    <div className="card">

      <h3>{vehicle.brand} {vehicle.model}</h3>

      <p>Año: {vehicle.year}</p>
      <p>Precio por día: ${vehicle.priceDay}</p>

      <p className={`status ${vehicle.status === "Disponible" ? "available" : "rented"}`}>
        Estado: {vehicle.status}
      </p>

      <button
        disabled={vehicle.status === "Alquilado"}
        onClick={() => onRent(vehicle.id)}
      >
        Alquilar
      </button>

    </div>

  )
}