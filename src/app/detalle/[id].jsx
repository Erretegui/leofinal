import { useLocalSearchParams, Link } from "expo-router";
import { View, Text, Pressable, StyleSheet, Alert } from "react-native";
import { useCart } from "../_layout";

const products = [
  { id: "1", name: "Máquina profesional", price: 45000 },
  { id: "2", name: "Tijera de barbería", price: 18000 },
  { id: "3", name: "Capa de barbería", price: 9500 },
  { id: "4", name: "After Shave", price: 7500 },
];

export default function Detalle() {
  const { id } = useLocalSearchParams();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === String(id));

  if (!product) {
    return <Text>Producto no encontrado</Text>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{product.name}</Text>

      <Text style={styles.price}>
        ${product.price.toLocaleString("es-AR")}
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => {
          addToCart(product);
          Alert.alert("Éxito", "Producto agregado al carrito");
        }}
      >
        <Text style={styles.buttonText}>Agregar al carrito</Text>
      </Pressable>

      <Link href="/" style={styles.link}>
        Volver a la tienda
      </Link>

      <Link href="/carrito" style={styles.link}>
        Ir al carrito
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#151515", padding: 25, justifyContent: "center" },
  title: { color: "white", fontSize: 28, fontWeight: "bold" },
  price: { color: "#c69b5c", fontSize: 24, marginVertical: 20 },
  button: { backgroundColor: "#c69b5c", padding: 15, borderRadius: 8 },
  buttonText: { color: "#151515", textAlign: "center", fontWeight: "bold" },
  link: { color: "white", marginTop: 20 },
});