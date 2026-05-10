import { useNavigate } from "react-router-dom"

export default function EventCard({ event }) {
  const navigate = useNavigate()
  const isFull = event.spotsLeft === 0

  return (
    <div
      onClick={() => navigate(`/events/${event.id}`)}
      style={{ opacity: isFull ? 0.6 : 1 }}
      className="event-card"
    >
      <h3>{event.title}</h3>
      <p className="card-meta">{new Date(event.date).toLocaleDateString("fr-FR", { dateStyle: "long" })}</p>
      <p className="card-meta">{event.location}</p>

      {isFull ? (
        <span className="badge full">Complet</span>
      ) : (
        <span className="badge">
          {event.spotsLeft} place{event.spotsLeft > 1 ? "s" : ""} restante{event.spotsLeft > 1 ? "s" : ""}
        </span>
      )}
    </div>
  )
}