import { Link } from "react-router";
import { useCart } from "../hooks/useCart";
import "./Carrito.css";

function Carrito() {
  const {
    carrito,
    eliminarProducto,
    cambiarCantidad,
    vaciarCarrito,
    total,
  } = useCart();

const finalizarCompra = () => {
  if (carrito.length === 0) {
    alert("Tu carrito está vacío.");
    return;
  }

  alert("¡Compra realizada con éxito!");

  vaciarCarrito();
};

  return (
    <main className="carrito">
      <header className="navbar">
        <h1>AE BARBER</h1>
        <Link to="/" className="boton-carrito">
          Volver a la tienda
        </Link>
      </header>

      <section className="contenido-carrito">
        <h2>Mi carrito</h2>

        {carrito.length === 0 ? (
          <div >
            <p>Tu carrito está vacío.</p>
            <Link className="iracomprar" to="/">Ir a comprar</Link>
          </div>
        ) : (
          <>
            {carrito.map((item) => (
              <article className="productos" key={item.producto.id}>
                {item.producto.imagen && (
                  <img
                    src={item.producto.imagen}
                    alt={item.producto.nombre}
                    width="100"
                  />
                )}

                <div  >
                  <h3>{item.producto.nombre}</h3>
                  <p>Precio: ${item.producto.precio.toLocaleString("es-AR")}</p>

                  <button className="cambiar"
                    onClick={() =>
                      cambiarCantidad(
                        item.producto.id,
                        item.cantidad - 1
                      )
                    }
                    disabled={item.cantidad <= 1}
                  >
                    -
                  </button>

                  <span> {item.cantidad} </span>

                  <button className="cambiar"
                    onClick={() =>
                      cambiarCantidad(
                        item.producto.id,
                        item.cantidad + 1
                      )
                    }
                    disabled={item.cantidad >= item.producto.stock}
                  >
                    +
                  </button>

                  <button className="eliminar"
                    onClick={() => eliminarProducto(item.producto.id)}
                  >
                    Eliminar
                  </button>
                </div>

                <strong>
                  ${(item.producto.precio * item.cantidad).toLocaleString("es-AR")}
                </strong>
              </article>
            ))}

            <h2>Total: ${total.toLocaleString("es-AR")}</h2>

            <button className="vaciar" onClick={vaciarCarrito}>
              Vaciar carrito
            </button>

            
<button className="pagar" onClick={finalizarCompra}>
  Finalizar compra
</button>

          </>
        )}
      </section>
    </main>
  );
}

export default Carrito;
