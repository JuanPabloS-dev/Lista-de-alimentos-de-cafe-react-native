import { StyleSheet, TextInput } from "react-native";

export default function SearchBar({ value, onChange }: any) {
  return (
    <TextInput
      placeholder="Buscar comida..."
      value={value}
      onChangeText={onChange}
      style={styles.input}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: "#f2f2f2",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
});
