export default function StatCard({ title, value, icon: Icon, accent = "green" }) {
  return <article className={`stat-card stat-${accent}`}><div className="stat-icon">{Icon && <Icon size={21}/>}</div><div><span>{title}</span><strong>{value}</strong></div></article>;
}
