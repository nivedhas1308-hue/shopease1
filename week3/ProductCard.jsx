
function ProductCard({
  image,
  name,
  author,
  price,
  onAddToCart
}) {
  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        color: "#000000",
        padding: "20px",
        border: "1px solid #dddddd",
        borderRadius: "10px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        textAlign: "center",
        overflow: "hidden",
        transition: "0.3s"
      }}
    >
      <img
        src={image}
        alt={name}
        style={{
          width: "100%",
          height: "260px",
          objectFit: "contain",
          marginBottom: "15px"
        }}
      />

      <h3
        style={{
          color: "#000000",
          fontSize: "19px",
          marginBottom: "10px"
        }}
      >
        {name}
      </h3>

      <p
        style={{
          color: "#555555",
          marginBottom: "10px"
        }}
      >
        Author: {author}
      </p>

      <p
        style={{
          color: "#000000",
          fontWeight: "bold",
          fontSize: "18px"
        }}
      >
        Price: ₹{price}
      </p>

      <a
        href="#contact"
        style={{
          display: "block",
          color: "#000000",
          margin: "15px 0",
          textDecoration: "underline"
        }}
      >
        View Details
      </a>

      <button
        onClick={onAddToCart}
        style={{
          backgroundColor: "#000000",
          color: "#ffffff",
          border: "1px solid #000000",
          padding: "12px 25px",
          borderRadius: "6px",
          cursor: "pointer",
          fontWeight: "bold",
          width: "100%"
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;


