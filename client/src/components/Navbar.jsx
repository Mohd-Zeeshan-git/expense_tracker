import { useNavigate } from 'react-router-dom'
import ThemeToggle from './ThemeToggle.jsx'

export default function Navbar() {
  const navigate = useNavigate()

  const logout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <nav className="flex justify-between items-center p-4 bg-white dark:bg-gray-800 shadow">
      <h1 className="font-bold text-lg">Expense Tracker</h1>

      <div className="flex gap-2">
        <ThemeToggle />
        <button
          onClick={logout}
          className="px-3 py-1 bg-red-500 text-white rounded"
        >
          Logout
        </button>
      </div>
    </nav>
  )
}
// import ThemeToggle from './ThemeToggle'

// export default function Navbar() {
//   return (
//     <nav className="flex justify-between p-4 bg-white dark:bg-gray-800 shadow">
//       <h1 className="font-bold">Expense Tracker</h1>
//       <ThemeToggle />
//     </nav>
//   )
// }
