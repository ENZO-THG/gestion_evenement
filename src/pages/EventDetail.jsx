import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { getEvent, registerToEvent } from "../api/events"

const emptyForm = { firstName: "", lastName: "", email: "" }

export default function EventDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [event, setEvent]           = useState(null)
  const [loading, setLoading]       = useState(true)
  const [form, setForm]             = useState(emptyForm)
  const [submitting, setSubmitting] = useState(false)
  const [feedback, setFeedback]     = useState(null)

  useEffect(() => {
    getEvent(id)
      .then(setEvent)
      .catch(() => navigate("/", { replace: true }))
      .finally(() => setLoading(false))
  }, [id])

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setFeedback(null)

    try {
      await registerToEvent(id, form)
      setFeedback({ type: "success", message: "Inscription confirmée !" })
      setForm(emptyForm)

      const updated = await getEvent(id)
      setEvent(updated)
    } catch (err) {
      const message =
        err.status === 409 ? "Cet email est déjà inscrit à cet événement." :
        err.status === 422 ? "Cet événement est complet." :
        err.message ?? "Une erreur est survenue."

      setFeedback({ type: "error", message })
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <p className="status">Chargement...</p>
  if (!event)  return null

  const isFull = event.spotsLeft === 0

  return (
    <div className="page">
      <button onClick={() => navigate(-1)} className="back-btn">← Retour</button>

      <div className="detail-header">
        <h1>{event.title}</h1>
        <p className="meta">{new Date(event.date).toLocaleDateString("fr-FR", { dateStyle: "long" })}</p>
        <p className="meta">{event.location}</p>
        {event.description && <p className="description">{event.description}</p>}
      </div>

      <div className={`spots-box ${isFull ? "full" : ""}`}>
        {isFull
          ? "Cet événement est complet."
          : `${event.spotsLeft} place${event.spotsLeft > 1 ? "s" : ""} restante${event.spotsLeft > 1 ? "s" : ""} sur ${event.capacity}`}
      </div>

      {isFull ? (
        <p className="full-notice">Les inscriptions sont fermées.</p>
      ) : (
        <form onSubmit={handleSubmit} className="register-form">
          <h2>S'inscrire</h2>

          <input name="firstName" placeholder="Prénom"      value={form.firstName} onChange={handleChange} required />
          <input name="lastName"  placeholder="Nom"         value={form.lastName}  onChange={handleChange} required />
          <input name="email"     placeholder="Email" type="email" value={form.email} onChange={handleChange} required />

          <button type="submit" disabled={submitting}>
            {submitting ? "Envoi..." : "Confirmer l'inscription"}
          </button>
        </form>
      )}

      {feedback && (
        <p className={`feedback ${feedback.type}`}>{feedback.message}</p>
      )}
    </div>
  )
}