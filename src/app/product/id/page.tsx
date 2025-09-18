interface Params {
  params: { id: string }
}

type Product = {
  name: string;
  price: string;
  description: string;
  image: string;
};

const data: { [key: string]: Product } = {
  '1': {
    name: 'Wireless Headphones',
    price: '$89.99',
    description: 'High quality wireless headphones with noise cancellation.',
    image: '/p1.jpg',
  },
  '2': {
    name: 'Smart Watch',
    price: '$129.99',
    description: 'Track your health and time in style.',
    image: '/p2.jpg',
  },
  '3': {
    name: 'Bluetooth Speaker',
    price: '$45.00',
    description: 'Portable speaker with rich sound.',
    image: '/p3.jpg',
  },
}

const ProductDetail = ({ params }: Params) => {
  const product = data[params.id]

  if (!product) return <p className="text-center">Product not found.</p>

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
      <img src={product.image} alt={product.name} className="w-full h-64 object-cover rounded mb-6" />
      <h2 className="text-3xl font-bold text-yellow-700 mb-2">{product.name}</h2>
      <p className="text-yellow-600 text-xl font-semibold mb-4">{product.price}</p>
      <p className="text-gray-700">{product.description}</p>
    </div>
  )
}

export default ProductDetail
