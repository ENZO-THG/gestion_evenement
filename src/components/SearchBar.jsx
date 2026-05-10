// Composant contrôlé : la valeur et le onChange viennent du parent
export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Rechercher un événement..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="search-bar"
    />
  )
}