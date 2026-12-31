
function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <h2>bookies</h2>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#books">Books</a>
        <a href="#categories">Categories</a>
        <a href="#cart">
          Cart ({cartCount})
        </a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
