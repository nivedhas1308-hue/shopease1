
function CartSummary({ cartCount }) {
  return (
    <div style={{
      backgroundColor: "#000000",
      color: "#ffffff",
      padding: "35px 20px",
      borderRadius: "10px",
      maxWidth: "620px",
      margin: "auto",
      textAlign: "center"
    }}>
      <h2 style={{
        color: "#ffffff",
        marginBottom: "15px"
      }}>
        Your Shopping Cart
      </h2>

      <p style={{
        fontSize: "18px",
        marginBottom: "10px"
      }}>
        Total Books Added: {cartCount}
      </p>

      <p style={{ color: "#ffffff" }}>
        Thank you for shopping with Bookie!
      </p>
    </div>
  );
}

export default CartSummary;


