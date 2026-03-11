const API = "http://localhost:3000"

export async function getVehicles() {
  const res = await fetch(`${API}/vehicles`)
  return res.json()
}

export async function createRental(data:any) {
  const res = await fetch(`${API}/rentals`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

  return res.json()
}