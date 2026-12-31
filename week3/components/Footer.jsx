
function Footer() {
  return (
    <footer style={{
      backgroundColor: "#000000",
      color: "#ffffff",
      padding: "35px 20px",
      textAlign: "center",
      marginTop: "30px"
    }}>

      <h2 style={{ color: "#ffffff" }}>
        Bookie
      </h2>

      <p>
        Your favourite destination for books!
      </p>

      <div style={{ margin: "20px 0" }}>
        <a href="#home" style={{
          color: "#ffffff",
          margin: "10px"
        }}>
          Home
        </a>

        <a href="#books" style={{
          color: "#ffffff",
          margin: "10px"
        }}>
          Books
        </a>

        <a href="#categories" style={{
          color: "#ffffff",
          margin: "10px"
        }}>
          Offers
        </a>

        <a href="#cart" style={{
          color: "#ffffff",
          margin: "10px"
        }}>
          Cart
        </a>
      </div>

      <p>
        Contact: bookie@gmail.com
      </p>

      <p>
        Privacy Policy | Terms & Conditions
      </p>

      <p>
        © 2026 Bookie. All rights reserved.
      </p>

    </footer>
  );
}

export default Footer;

