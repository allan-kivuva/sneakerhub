import { useEffect, useState } from 'react'
import axios from 'axios'

function useProducts() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetchProducts()
  }, [])

  async function fetchProducts() {
    const response = await axios.get(
      'http://localhost:3001/products'
    )

    setProducts(response.data)
  }

  async function addProduct(product) {
    const response = await axios.post(
      'http://localhost:3001/products',
      product
    )

    setProducts([...products, response.data])
  }

  async function deleteProduct(id) {
    await axios.delete(
      `http://localhost:3001/products/${id}`
    )

    setProducts(
      products.filter(product => product.id !== id)
    )
  }

  async function updateProduct(id, updatedProduct) {
    const response = await axios.patch(
      `http://localhost:3001/products/${id}`,
      updatedProduct
    )

    setProducts(
      products.map(product =>
        product.id === id ? response.data : product
      )
    )
  }

  return {
    products,
    addProduct,
    deleteProduct,
    updateProduct
  }
}

export default useProducts