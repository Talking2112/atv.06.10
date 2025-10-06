import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
} from "react-native";
import { useState, useEffect } from "react";

export default function App() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://www.fabiooliveira.cloud/api_aula/filmes/", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: "a8ea3f9c1e47b2d89f0d41b7f3c2d0c6",
      },
    })
      .then((response) => response.json())
      .then((data) => {
        setGames(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#b30000" />
        <Text style={{ color: "#fff" }}>Carregando...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Filmes da Marvel</Text>

      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        {games.map((item, index) => (
          <View style={styles.card} key={index}>
            <Image source={{ uri: item.linkPoster }} style={styles.image} />

            <Text style={styles.title}>{item.titulo}</Text>
            <Text style={styles.text}>Franquia: {item.franquia}</Text>
            <Text style={styles.text}>Ano: {item.anoLancamento}</Text>
            <Text style={styles.boxOffice}>
              Bilheteria:{" "}
              <Text style={styles.boxOfficeValue}>
                {parseInt(item.valorArrecadacao).toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </Text>{" "}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#a11e1e",
    padding: 10,
  },
  header: {
    fontSize: 25,
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
    marginBottom: 10,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: "#8B0000",
    alignItems: "center",
    justifyContent: "center",
  },
  scrollViewContent: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    width: "47%",
    borderWidth: 2,
    borderColor: "#8B0000",
  },
  image: {
    width: 120,
    height: 170,
    marginBottom: 8,
    marginLeft: 14,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginLeft: 5,
  },
  text: {
    fontSize: 14,
    color: "gray",
    marginLeft: 5,
    textAlign: "left",
  },
  boxOffice: {
    color: "red",
    fontSize: 14,
    textAlign: "left",
    marginTop: 5,
    fontWeight: "bold",
  },
  boxOfficeValue: {
    color: "red",
  },
});