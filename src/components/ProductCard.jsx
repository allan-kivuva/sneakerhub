function ProductCard({
  product,
  onDelete,
  onUpdate
}) {
  return (
    <div className="bg-gray-100 rounded-xl shadow-md p-5">
      
      <h2 className="text-2xl font-bold text-gray-800">
        {product.name}
      </h2>

      <p className="mt-3 text-gray-600">
        {product.description}
      </p>

      <p className="mt-3 text-gray-700">
        Brand: {product.brand}
      </p>

      <p className="mt-2 text-xl font-bold">
        ${product.price}
      </p>

      {onUpdate && (
        <button
          onClick={() =>
            onUpdate(product.id, {
              price: product.price + 10
            })
          }
          className="bg-blue-500 text-white px-4 py-2 rounded mt-5 mr-2"
        >
          Increase Price
        </button>
      )}

      {onDelete && (
        <button
          onClick={() => onDelete(product.id)}
          className="bg-red-500 text-white px-4 py-2 rounded mt-5"
        >
          Delete
        </button>
      )}
    </div>
  )
}

export default ProductCard