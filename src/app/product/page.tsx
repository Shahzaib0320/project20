import Link from 'next/link'

const products = [
  { id: '1', name: 'Wireless Headphones', price: '$89.99', image: '/p1.jpg' },
  { id: '2', name: 'Smart Watch', price: '$129.99', image: '/p2.jpg' },
  { id: '3', name: 'Bluetooth Speaker', price: '$45.00', image: '/p3.jpg' },
]

const Products = () => {
  return (
    <section>
      <h2 className="text-3xl font-bold text-yellow-600 mb-6 text-center">Featured Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <Link key={p.id} href={`/product/${p.id}`}>
            <div className="bg-white p-4 rounded shadow hover:shadow-lg transition">
              <img src={p.image} alt={p.name} className="w-full h-48 object-cover rounded mb-4" />
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="text-yellow-600 font-bold">{p.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Products
