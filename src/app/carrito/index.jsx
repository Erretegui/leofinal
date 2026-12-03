import { Link } from "expo-router";
import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";
import { useCart } from "../_layout";

export default function Carrito() {
  const { cart, removeFromCart } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Mi carrito</Text>

      {cart.length === 0 ? (
        <Text style={styles.text}>El carrito está vacío.</Text>
      ) : (
        cart.map((item) => (
          <View style={styles.card} key={item.id}>
            <Text style={styles.name}>{item.name}</Text>

            <Text style={styles.text}>
              Cantidad: {item.quantity}
            </Text>

            <Text style={styles.price}>
              ${(item.price * item.quantity).toLocaleString("es-AR")}
            </Text>

            <Pressable onPress={() => removeFromCart(item.id)}>
              <Text style={styles.remove}>Eliminar</Text>
            </Pressable>
          </View>
        ))
      )}

      <Text style={styles.total}>
        Total: ${total.toLocaleString("es-AR")}
      </Text>

      <Link href="/" style={styles.link}>
        Volver a la tienda
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#151515", padding: 20, paddingTop: 55 },
  title: { color: "white", fontSize: 28, fontWeight: "bold", marginBottom: 20 },
  card: { backgroundColor: "#252525", padding: 18, marginBottom: 15, borderRadius: 10 },
  name: { color: "white", fontSize: 18, fontWeight: "bold" },
  text: { color: "#ccc", marginTop: 10 },
  price: { color: "#c69b5c", marginTop: 10 },
  remove: { color: "#ff6666", marginTop: 12 },
  total: { color: "#c69b5c", fontSize: 23, fontWeight: "bold", marginTop: 20 },
  link: { color: "white", marginTop: 25 },
});