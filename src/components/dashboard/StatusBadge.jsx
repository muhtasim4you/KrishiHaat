const tones = {
  open: "green", confirmed: "green", paid: "green", valid: "green", active: "green", verified: "green",
  pending: "yellow", unpaid: "yellow", waiting: "yellow",
  dispatched: "blue",
  delivered: "purple",
  refund_pending: "orange",
  failed: "red",
  cancelled: "gray", inactive: "gray",
};

export default function StatusBadge({ status }) {
  const value = String(status || "");
  return <span className={`status-badge badge-${tones[value.toLowerCase()] || "gray"}`}>{value.replaceAll("_", " ")}</span>;
}
