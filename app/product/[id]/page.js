async function getProduct(id) {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);

  if (!res.ok) {
    throw new Error("Failed to fetch product");
  }

  return res.json();
}

export default async function ProductDetails({ params }) {
  const { id } = await params;   // ✅ Next.js 15

  const product = await getProduct(id);

  return (
    <div className="container">
      <img
        src={product.image}
        alt={product.title}
        width="200"
      />

      <h1>{product.title}</h1>

      <p>{product.description}</p>

      <h2>₹{product.price}</h2>
    </div>
  );
}