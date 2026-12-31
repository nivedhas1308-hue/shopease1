
import ProductCard from "../components/ProductCard";
import CartSummary from "../components/CartSummary";

const products = [
  {
    id: 1,
    name: "Atomic Habits",
    author: "James Clear",
    price: 499,
    image: "/images/atomic-habits.jpg"
  },
  {
    id: 2,
    name: "Ikigai",
    author: "Hector Garcia",
    price: 399,
    image: "/images/ikigai.jpg"
  },
  {
    id: 3,
    name: "The 48 Laws of Power",
    author: "Robert Greene",
    price: 499,
    image: "/images/power.jpg"
  },
  {
    id: 4,
    name: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    price: 450,
    image: "/images/rich-dad-poor-dad.jpg"
  },
  {
    id: 5,
    name: "The Alchemist",
    author: "Paulo Coelho",
    price: 399,
    image: "/images/alchemist.jpg"
  },
  {
    id: 6,
    name: "The Psychology of Money",
    author: "Morgan Housel",
    price: 420,
    image: "/images/psychology-of-money.jpg"
  }
];

function Home({ onAddToCart, cartCount }) {
  return (
    <div style={{
      fontFamily: "Arial, sans-serif",
      backgroundColor: "#ffffff",
      color: "#000000",
      minHeight: "100vh"
    }}>

      {/* HERO SECTION */}
      <section id="home" style={{
        backgroundColor: "#000000",
        color: "#ffffff",
        padding: "65px 20px",
        textAlign: "center"
      }}>
        <h1 style={{ fontSize: "42px" }}>
          Welcome to Bookie
        </h1>

        <p style={{ fontSize: "18px" }}>
          Discover your favourite books at great prices.
        </p>

        <a href="#books" style={{
          display: "inline-block",
          backgroundColor: "#ffffff",
          color: "#000000",
          padding: "14px 32px",
          textDecoration: "none",
          fontWeight: "bold",
          borderRadius: "5px",
          marginTop: "15px"
        }}>
          Shop Now
        </a>
      </section>

      {/* BOOKS SECTION */}
      <section id="books" style={{
        padding: "45px 5%",
        textAlign: "center"
      }}>
        <h2 style={{
          fontSize: "32px",
          color: "#000000",
          marginBottom: "35px"
        }}>
          Our Books
        </h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: "25px",
          maxWidth: "1100px",
          margin: "auto"
        }}>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              image={product.image}
              name={product.name}
              author={product.author}
              price={product.price}
              onAddToCart={() => onAddToCart(product)}
            />
          ))}
        </div>
      </section>

      {/* SPECIAL OFFERS */}
      <section id="categories" style={{
        backgroundColor: "#eeeeee",
        color: "#000000",
        padding: "35px 20px",
        textAlign: "center",
        margin: "20px 5%",
        borderRadius: "8px"
      }}>
        <h2 style={{ color: "#000000" }}>
          Special Offers!
        </h2>

        <p style={{ fontSize: "18px" }}>
          Get 20% OFF on your first purchase.
        </p>
      </section>

      {/* SHOPPING CART */}
      <section id="cart" style={{
        padding: "40px 20px",
        textAlign: "center"
      }}>
        <CartSummary cartCount={cartCount} />
      </section>

    </div>
  );
}

export default Home;

