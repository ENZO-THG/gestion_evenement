// Données fictives pour tester l'interface sans backend
// Gestion centralisée des erreurs HTTP (400, 404, 409, 422)
const events = [
  {
    id: "1",
    title: "Conférence Tech Ouaga 2025",
    description: "Une journée autour des nouvelles technologies en Afrique.",
    date: "2025-11-15T09:00:00Z",
    location: "Ouagadougou, Burkina Faso",
    capacity: 100,
    spotsLeft: 42,
  },
  {
    id: "2",
    title: "Atelier Design ",
    description: "Apprenez à résoudre des problèmes de façon créative.",
    date: "2025-12-01T14:00:00Z",
    location: "Bobo-Dioulasso",
    capacity: 30,
    spotsLeft: 0,
  },
  {
    id: "3",
    title: "Startup Weekend",
    description: "48h pour construire un produit de zéro.",
    date: "2025-12-20T08:00:00Z",
    location: "Ouagadougou, Burkina Faso",
    capacity: 60,
    spotsLeft: 15,
  },
]

// Simule un délai réseau 
function wait(ms = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function getEvents({ search = "" } = {}) {
  await wait()
  if (!search) return events
  return events.filter((e) =>
    e.title.toLowerCase().includes(search.toLowerCase())
  )
}

export async function getEvent(id) {
  await wait()
  const event = events.find((e) => e.id === id)
  if (!event) throw { status: 404 }
  return event
}

export async function registerToEvent(eventId, form) {
  await wait()
  const event = events.find((e) => e.id === eventId)
  if (!event) throw { status: 404 }
  if (event.spotsLeft === 0) throw { status: 422, message: "Cet événement est complet." }
  // Simule une inscription réussie
  event.spotsLeft -= 1
  return { id: "reg_001", eventId, ...form, registeredAt: new Date().toISOString() }
}