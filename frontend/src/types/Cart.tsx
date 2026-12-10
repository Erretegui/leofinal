import type { Product } from "./Product";

// Producto agregado al carrito
export interface CartItem {
  producto: Product;
  cantidad: number;
}

// Estructura que espera FastAPI en ProductoCarrito
export interface ProductoCarrito {
  producto_id: number;
  cantidad: number;
}

// Estructura que espera FastAPI en Compra
export interface Compra {
  comprador: string;
  email: string;
  productos: ProductoCarrito[];
}
