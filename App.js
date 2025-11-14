import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList, ScrollView } from "react-native";

export default function App() {
  const [currencyList, setCurrencyList] = useState([]);

  useEffect(() => {
    fetch("https://economia.awesomeapi.com.br/json/all")
      .then((res) => res.json())
      .then((data) => setCurrencyList(Object.values(data)))
      .catch(() => alert("Erro ao carregar moedas"));
  }, []);

  const HeaderSection = () => (
    <View style={styles.header}>
      <Text style={styles.title}>My Wallet</Text>
      <Text style={styles.balanceDescription}>Current balance</Text>
      <Text style={styles.balance}>$ 3,635</Text>

      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.purchaseBtn}>
          <Text style={styles.purchaseText}>Buy</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.exchangeBtn}>
          <Text style={styles.exchangeText}>Sell</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const CurrencyCard = ({ item }) => (
    <View style={styles.currencyCard}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <View style={styles.currencyIcon} />
        <Text style={styles.currencyCode}>{item.code}</Text>
      </View>

      <View style={{ alignItems: "flex-end" }}>
        <Text style={styles.currencyValue}>R$ {Number(item.bid).toFixed(2)}</Text>
        <Text
          style={[
            styles.currencyVariation,
            item.varBid >= 0 ? styles.isUp : styles.isDown,
          ]}
        >
          {item.varBid}
        </Text>
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <HeaderSection />

      <FlatList
        data={currencyList}
        keyExtractor={(item) => item.code}
        renderItem={({ item }) => <CurrencyCard item={item} />}
        scrollEnabled={false}
      />
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 22,
    backgroundColor: "#121212", // 🔥 Novo fundo (preto suave)
  },

  header: {
    marginBottom: 25,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#00D4FF",
    marginBottom: 8,
  },

  balanceDescription: {
    fontSize: 14,
    color: "#cfcfcf",
  },

  balance: {
    fontSize: 34,
    fontWeight: "800",
    color: "#00D4FF",
    marginBottom: 18,
  },

  actionRow: {
    flexDirection: "row",
    gap: 12,
  },

  // 🔵 Botão de comprar (novo estilo azul neon)
  purchaseBtn: {
    backgroundColor: "#0077FF",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 28,
  },
  purchaseText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 15,
  },

  // 🔴 Botão de vender (novo estilo vermelho neon)
  exchangeBtn: {
    backgroundColor: "#FF0044",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 28,
  },
  exchangeText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 15,
  },

  currencyCard: {
    backgroundColor: "#1E1E1E",
    borderRadius: 18,
    padding: 18,
    marginBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 4,
  },

  currencyIcon: {
    width: 28,
    height: 28,
    backgroundColor: "#00D4FF",
    borderRadius: 14,
  },

  currencyCode: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#E2E8F0",
  },

  currencyValue: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#E2E8F0",
  },

  currencyVariation: {
    fontSize: 12,
  },

  isUp: {
    color: "#00FF88",
  },

  isDown: {
    color: "#FF5555",
  },
});
