
import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  return (
    <>
      <Navbar />

      <Home
        onAddToCart={addToCart}
        cartCount={cart.length}
      />

      <Footer />
    </>
  );
}

export default App;
