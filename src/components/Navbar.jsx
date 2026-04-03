import { Link } from "react-router-dom";


function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "15px",
      backgroundColor: "#222",
      color: "white"
    }}>
      <h2>                   </h2>

      <div>
        <Link to="/" style={{margin: "10px", color: "white"}}>Inicio</Link>
        <Link to="/projects" style={{margin: "10px", color: "white"}}>Proyectos</Link>
        <Link to="/about" style={{margin: "10px", color: "white"}}>Sobre mí</Link>
        <Link to="/contact" style={{margin: "10px", color: "white"}}>Contacto</Link>
      </div>
    </nav>
  );
}

export default Navbar;