import { Ionicons } from "@expo/vector-icons";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FoodCard from "../components/FoodCard";
import RestaurantCard from "../components/RestaurantCard";
import { useCart } from "../context/CartContext";
import { useFavorites } from "../context/FavoritesContext";
import { colors } from "../theme/colors";
import { spacing } from "../theme/typography";

export default function FavoritesScreen({ navigation }) {
  const { favorites } = useFavorites();
  const { addItem } = useCart();

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <Text style={styles.title}>Favorites</Text>
      <FlatList
        data={favorites.filter((i) => i.price != null)}
        ListHeaderComponent={
  <>
    {favorites.filter((i) => i.price == null).map((r) => (
      <View key={r.id} style={{ marginBottom: spacing.md }}>
        <RestaurantCard
          restaurant={r}
          onPress={() => navigation.navigate("Restaurant", { id: r.id })}
        />
      </View>
    ))}
  </>
}
        keyExtractor={(i) => i.id}
        numColumns={2}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        ListEmptyComponent={favorites.length ? null :
          <View style={styles.emptyWrap}>
            <Ionicons name="heart-outline" size={44} color={colors.border} />
            <Text style={styles.emptyText}>
              Tap the heart on any dish to save it here.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <FoodCard
            item={item}
            onPress={() => navigation.navigate("ProductDetail", { id: item.id })}
            onAdd={() => addItem(item.id, 1)}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  title: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.text,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  grid: { paddingHorizontal: spacing.lg, paddingBottom: 140, flexGrow: 1 },
  emptyWrap: { alignItems: "center", justifyContent: "center", paddingTop: spacing.xxl, width: "100%" },
  emptyText: {
    color: colors.textMuted,
    marginTop: spacing.md,
    textAlign: "center",
    paddingHorizontal: spacing.xl,
  },
});
