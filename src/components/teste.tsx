import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Button, FlatList, StyleSheet, Text, View } from "react-native";
import Purchases from "react-native-purchases";

export const PlanScreen = () => {
  const [loading, setLoading] = useState(true);
  const [packages, setPackages] = useState<any[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOfferings = async () => {
      try {
        const offerings = await Purchases.getOfferings();

        if (
          offerings.current &&
          offerings.current.availablePackages.length > 0
        ) {
          setPackages(offerings.current.availablePackages);
        } else {
          setError("Nenhum plano disponível no momento.");
        }
      } catch (err) {
        console.error("Erro ao buscar planos:", err);
        setError("Erro ao buscar planos.");
      } finally {
        setLoading(false);
      }
    };

    fetchOfferings();
  }, []);

  const handlePurchase = async (selectedPackage: any) => {
    try {
      const purchaseResult = await Purchases.purchasePackage(selectedPackage);
      const customerInfo = await Purchases.getCustomerInfo();

      if (customerInfo.entitlements.active["premium"]) {
        Alert.alert("✅ Assinatura ativada com sucesso!");
      } else {
        Alert.alert("❌ Assinatura não ativada.");
      }
    } catch (error: any) {
      if (!error.userCancelled) {
        Alert.alert("Erro na compra:", error.message);
      }
    }
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
        <Text style={{ marginTop: 8 }}>Carregando planos...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={{ color: "red" }}>{error}</Text>
      </View>
    );
  }

  return (
    <FlatList
      contentContainerStyle={{ padding: 16 }}
      data={packages}
      keyExtractor={(item) => item.identifier}
      renderItem={({ item }) => (
        <View style={styles.planCard}>
          <Text style={styles.title}>{item.product.title}</Text>
          <Text style={styles.price}>{item.product.priceString}</Text>
          <Text style={styles.description}>{item.product.description}</Text>
          <Button title="Assinar" onPress={() => handlePurchase(item)} />
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  planCard: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
  },
  title: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 4,
  },
  price: {
    fontSize: 15,
    marginBottom: 4,
  },
  description: {
    color: "#666",
    marginBottom: 12,
  },
});
