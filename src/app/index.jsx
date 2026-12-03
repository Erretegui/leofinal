import { Link } from "expo-router";
import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { useCart } from "./_layout";

const products = [
  { id: "1", name: "Máquina profesional", price: 45000 },
  { id: "2", name: "Tijera de barbería", price: 18000 },
  { id: "3", name: "Capa de barbería", price: 9500 },
  { id: "4", name: "After Shave", price: 7500 },
];

export default function Home() {
  const { cart } = useCart();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.brand}>BARBER SHOP</Text>
      <Text style={styles.title}>Productos profesionales</Text>

      <Link href="/carrito" asChild>
        <Pressable style={styles.cart}>
          <Text style={styles.buttonText}>
            Mi carrito ({cart.length})
          </Text>
        </Pressable>
      </Link>

      {products.map((product) => (
        <View style={styles.card} key={product.id}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.price}>
            ${product.price.toLocaleString("es-AR")}
          </Text>

          <Link href={`/detalle/${product.id}`} asChild>
            <Pressable style={styles.button}>
              <Text style={styles.buttonText}>Ver producto</Text>
            </Pressable>
          </Link>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#151515", padding: 20, paddingTop: 55 },
  brand: { color: "#c69b5c", fontSize: 18, fontWeight: "bold" },
  title: { color: "white", fontSize: 26, marginVertical: 20 },
  card: { backgroundColor: "#252525", padding: 20, borderRadius: 10, marginBottom: 15 },
  name: { color: "white", fontSize: 19, fontWeight: "bold" },
  price: { color: "#c69b5c", fontSize: 18, marginVertical: 12 },
  cart: { backgroundColor: "#c69b5c", padding: 15, borderRadius: 8, marginBottom: 20 },
  button: { backgroundColor: "#c69b5c", padding: 12, borderRadius: 8, alignItems: "center" },
  buttonText: { color: "#151515", fontWeight: "bold", textAlign: "center" },
});