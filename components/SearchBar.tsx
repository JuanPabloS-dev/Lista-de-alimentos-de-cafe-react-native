import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

type Props = {
  value: string;
  onChange: (text: string) => void;
  onSearch: () => void;
};

export default function SearchBar({ value, onChange, onSearch }: Props) {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Buscar comida..."
        value={value}
        onChangeText={onChange}
        style={styles.input}
      />

      <Pressable style={styles.button} onPress={onSearch}>
        <Text style={styles.buttonText}>Buscar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginBottom: 10,
  },
  input: {
    flex: 1,
    backgroundColor: "#F5E6D3",
    padding: 10,
    borderRadius: 8,
    marginRight: 5,
  },
  button: {
    backgroundColor: "#8B5E3C",
    paddingHorizontal: 15,
    justifyContent: "center",
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});
