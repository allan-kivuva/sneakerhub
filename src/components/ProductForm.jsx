import { useState } from 'react'

function ProductForm({ addProduct }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    brand: '',
    price: ''
  })

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  function handleSubmit(e) {
    e.preventDefault()

    addProduct({
      ...formData,
      price: Number(formData.price)
    })

    setFormData({
      name: '',
      description: '',
      brand: '',
      price: ''
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded-xl p-6 max-w-md mx-auto mb-10"
    >
      <input
        type="text"
        name="name"
        placeholder="Sneaker Name"
        value={formData.name}
        onChange={handleChange}
        className="border p-3 rounded w-full mb-4"
        required
      />

      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
        className="border p-3 rounded w-full mb-4"
        required
      />

      <input
        type="text"
        name="brand"
        placeholder="Brand"
        value={formData.brand}
        onChange={handleChange}
        className="border p-3 rounded w-full mb-4"
        required
      />

      <input
        type="number"
        name="price"
        placeholder="Price"
        value={formData.price}
        onChange={handleChange}
        className="border p-3 rounded w-full mb-4"
        required
      />

      <button className="bg-black text-white px-5 py-3 rounded w-full">
        Add Product
      </button>
    </form>
  )
}

export default ProductForm