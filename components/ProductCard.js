"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="card">
      <Image
        src={product.image}
        alt={product.title}
        width={150}
        height={150}
      />

      <h3>{product.title}</h3>

      <p>
        <strong>Price:</strong> ₹{product.price}
      </p>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>

      <br />
      <br />

      <Link href={`/product/${product.id}`}>
        <button>View Details</button>
      </Link>
    </div>
  );
}