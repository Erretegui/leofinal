import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";

import type { Product } from "../types/Product";
import type { CartItem } from "../types/Cart";

interface CartContextType {
  carrito: CartItem[];
  agregarProducto: (producto: Product) => void;
  eliminarProducto: (productoId: number) => void;
  cambiarCantidad: (productoId: number, cantidad: number) => void;
  vaciarCarrito: () => void;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [carrito, setCarrito] = useState<CartItem[]>(() => {
    const guardado = localStorage.getItem("carrito");
    return guardado ? JSON.parse(guardado) : [];
  });

  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }, [carrito]);

  const agregarProducto = (producto: Product) => {
    setCarrito((actual) => {
      const existente = actual.find(
        (item) => item.producto.id === producto.id
      );

      if (existente) {
        if (existente.cantidad >= producto.stock) {
          return actual;
        }

        return actual.map((item) =>
          item.producto.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }

      if (producto.stock <= 0) return actual;

      return [...actual, { producto, cantidad: 1 }];
    });
  };

  const eliminarProducto = (productoId: number) => {
    setCarrito((actual) =>
      actual.filter((item) => item.producto.id !== productoId)
    );
  };

  const cambiarCantidad = (productoId: number, cantidad: number) => {
    setCarrito((actual) =>
      actual.map((item) =>
        item.producto.id === productoId
          ? {
              ...item,
              cantidad: Math.max(
                1,
                Math.min(cantidad, item.producto.stock)
              ),
            }
          : item
      )
    );
  };

  const vaciarCarrito = () => {
    setCarrito([]);
  };

  const total = carrito.reduce(
    (acumulado, item) =>
      acumulado + item.producto.precio * item.cantidad,
    0
  );

  return (
    <CartContext.Provider
      value={{
        carrito,
        agregarProducto,
        eliminarProducto,
        cambiarCantidad,
        vaciarCarrito,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCartContext() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCartContext debe utilizarse dentro de CartProvider"
    );
  }

  return context;
}
