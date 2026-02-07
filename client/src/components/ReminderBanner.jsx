export default function ReminderBanner({ message }) {
  if (!message) return null

  return (
    <div className="bg-yellow-100 text-yellow-800 p-3 rounded mb-4">
      🔔 {message}
    </div>
  )
}
