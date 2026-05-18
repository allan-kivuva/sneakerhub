import ProductForm from '../components/ProductForm'
import ProductCard from '../components/ProductCard'
import useProducts from '../hooks/useProducts'

function Admin() {
  const {
    products,
    addProduct,
    deleteProduct,
    updateProduct
  } = useProducts()

  return (
    <div className="p-5">
      <ProductForm addProduct={addProduct} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onDelete={deleteProduct}
            onUpdate={updateProduct}
          />
        ))}
      </div>
    </div>
  )
}

export default Admin