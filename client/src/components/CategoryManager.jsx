import { useState } from 'react'

export default function CategoryManager({ categories, setCategories }) {
  const [newCategory, setNewCategory] = useState('')

  const addCategory = () => {
    if (!newCategory) return
    setCategories(prev => [...prev, newCategory])
    setNewCategory('')
  }

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h3 className="font-semibold mb-2">Custom Categories</h3>

      <input
        className="input mb-2"
        placeholder="New category"
        value={newCategory}
        onChange={e => setNewCategory(e.target.value)}
      />

      <button className="btn mb-2" onClick={addCategory}>
        Add Category
      </button>

      <ul className="text-sm text-gray-600">
        {categories.map(c => <li key={c}>• {c}</li>)}
      </ul>
    </div>
  )
}
