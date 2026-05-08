import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import FoodList from "../../components/FoodList";
import SearchBar from "../../components/SearchBar";

export default function HomeScreen() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [itemsPerPage] = useState(10);

  useEffect(() => {
    fetch("https://devsapihub.com/api-fast-food")
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setFilteredData(json);
      });
  }, [page]);

  const handleSearch = () => {
    if (search.trim() === "") {
      setFilteredData(data);
      setPage(1);
      return;
    }

    const results = data.filter((item: any) =>
      item.name.toLowerCase().includes(search.toLowerCase()),
    );

    setFilteredData(results);
    setPage(1);
  };
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const paginatedData = filteredData.slice(startIndex, endIndex);
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>CafeDev ☕</Text>
      <Pressable
        style={styles.cameraButton}
        onPress={() => router.push("/camera")}
      >
        <Text style={styles.buttonText}>Abrir Cámara</Text>
      </Pressable>
      <SearchBar value={search} onChange={setSearch} onSearch={handleSearch} />
      <FoodList data={paginatedData} />
      {filteredData.length === 0 && (
        <Text style={styles.noResults}>Elemento no encontrado</Text>
      )}
      <View style={styles.pagination}>
        <Pressable
          style={[styles.button, page === 1 && styles.disabled]}
          disabled={page === 1}
          onPress={() => setPage(page - 1)}
        >
          <Text style={styles.buttonText}>Anterior</Text>
        </Pressable>

        <Text style={styles.pageText}>
          {page} / {totalPages}
        </Text>

        <Pressable
          style={[styles.button, page === totalPages && styles.disabled]}
          disabled={page === totalPages}
          onPress={() => setPage(page + 1)}
        >
          <Text style={styles.buttonText}>Siguiente</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF3E8",
    padding: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  button: {
    backgroundColor: "#8B5E3C",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },

  pageText: {
    fontWeight: "bold",
    color: "#6B3E26",
  },

  disabled: {
    backgroundColor: "#D7C2A3",
  },
  noResults: {
    textAlign: "center",
    marginTop: 20,
    fontWeight: "bold",
    color: "#6B3E26",
  },
  cameraButton: {
    backgroundColor: "#8B5E3C",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: "center",
    marginBottom: 15,
  },
});
