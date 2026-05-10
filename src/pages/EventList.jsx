import { useEffect, useState } from "react"
import { getEvents } from "../api/events"
import EventCard from "../components/EventCard"
import SearchBar from "../components/SearchBar"

export default function EventList() {
  const [events, setEvents]   = useState([])
  const [search, setSearch]   = useState("")
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    setLoading(true)
    getEvents({ search })
      .then(setEvents)
      .catch(() => setError("Impossible de charger les événements."))
      .finally(() => setLoading(false))
  }, [search])

  if (loading) return <p className="status">Chargement...</p>
  if (error)   return <p className="status error">{error}</p>

  return (
    <div className="page">
      <h1>Événements</h1>
      <SearchBar value={search} onChange={setSearch} />

      {events.length === 0 ? (
        <p className="status">Aucun événement trouvé.</p>
      ) : (
        <div className="event-grid">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  )
}