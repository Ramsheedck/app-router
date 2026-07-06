import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      style={{
        background: "#0070f3",
        padding: "15px",
        display: "flex",
        justifyContent: "space-around",
      }}
    >
      <Link href="/" style={{ color: "white", textDecoration: "none" }}>
        Home
      </Link>

      <Link href="/products" style={{ color: "white", textDecoration: "none" }}>
        Products
      </Link>

      <Link href="/cart" style={{ color: "white", textDecoration: "none" }}>
        Cart
      </Link>

      <Link href="/about" style={{ color: "white", textDecoration: "none" }}>
        About
      </Link>

      <Link href="/contact" style={{ color: "white", textDecoration: "none" }}>
        Contact
      </Link>
    </nav>
  );
}