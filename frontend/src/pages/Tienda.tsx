
import { useEffect, useState } from "react";import { Link } from "react-router";
import api from "../services/api";
import type { Product } from "../types/Product";
import { useCart } from "../hooks/useCart";
import AccionesCarrito from "../components/cart/AccionesCarrito";
import "./Tienda.css";


function Tienda() {
  const [productos, setProductos] = useState<Product[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const { carrito } = useCart();

  const cantidadTotal = carrito.reduce(
    (suma, item) => suma + item.cantidad,
    0
  );

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const respuesta = await api.get<Product[]>("/productos");
        setProductos(respuesta.data);
      } catch (error) {
        console.error(error);
        setError("No se pudieron cargar los productos.");
      } finally {
        setCargando(false);
      }
    };

    cargarProductos();
  }, []);

  return (
    <main className="tienda">
      <header className="navbar">
        <h1>AE BARBER</h1>

        <Link to="/carrito" className="boton-carrito">
          🛒 Carrito ({cantidadTotal})
        </Link>
      </header>

      <section className="presentacion">
        <h2>Todo para tu barbería</h2>
        <p>Productos profesionales para barberos.</p>
      </section>

      <section className="catalogo">
        <h2>Nuestros productos</h2>

        {cargando && <p>Cargando productos...</p>}
        {error && <p>{error}</p>}

        <div className="productos-grid">
          {productos.map((producto) => (
            <article className="producto-card" key={producto.id}>
              {producto.imagen && (
                <img
                  className="producto-imagen"
                  src={producto.imagen}
                  alt={producto.nombre}
                />
              )}

              <div className="producto-info">
                <h3>{producto.nombre}</h3>
                <p>{producto.descripcion}</p>

                <span className="precio">
                  ${producto.precio.toLocaleString("es-AR")}
                </span>

                <p>Stock: {producto.stock}</p>

                <AccionesCarrito producto={producto} />
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Tienda;
