import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json",
  },
});

// Obtener todos los productos
export const obtenerProductos = async () => {
  const respuesta = await api.get("/productos");
  return respuesta.data;
};

// Obtener un producto por su ID
export const obtenerProducto = async (id: number) => {
  const respuesta = await api.get(`/productos/${id}`);
  return respuesta.data;
};

// Registrar una compra
export const realizarCompra = async (compra: {
  comprador: string;
  email: string;
  productos: {
    producto_id: number;
    cantidad: number;
  }[];
}) => {
  const respuesta = await api.post("/checkout", compra);
  return respuesta.data;
};

export default api;