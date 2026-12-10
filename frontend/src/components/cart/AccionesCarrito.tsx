import type { Product } from "../../types/Product";
import { useCart } from "../../hooks/useCart";

interface Props {
  producto: Product;
}

function CartButton({ producto }: Props) {
  const {
    carrito,
    agregarProducto,
    eliminarProducto,
    cambiarCantidad,
  } = useCart();

  const item = carrito.find(
    (item) => item.producto.id === producto.id
  );

  const cantidad = item?.cantidad ?? 0;

  if (cantidad === 0) {
    return (
      <button
        onClick={() => agregarProducto(producto)}
        disabled={producto.stock <= 0}
      >
        {producto.stock > 0
          ? "Agregar al carrito"
          : "Sin stock"}
      </button>
    );
  }

  return (
    <div>
      <button
        onClick={() =>
          cambiarCantidad(producto.id, cantidad - 1)
        }
        disabled={cantidad <= 1}
      >
        -
      </button>

      <span>{cantidad}</span>

      <button
        onClick={() =>
          cambiarCantidad(producto.id, cantidad + 1)
        }
        disabled={cantidad >= producto.stock}
      >
        +
      </button>

      <button
        onClick={() => eliminarProducto(producto.id)}
      >
        Eliminar
      </button>
    </div>
  );
}

export default CartButton;
