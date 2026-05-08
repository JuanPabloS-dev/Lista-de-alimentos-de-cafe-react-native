import * as LocalAuthentication from "expo-local-authentication";
import { router } from "expo-router";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Login() {
  const entrar = async () => {
    try {
      const compatible = await LocalAuthentication.hasHardwareAsync();

      if (!compatible) {
        Alert.alert("No compatible", "Este dispositivo no soporta biometría.");
        return;
      }

      const enrolled = await LocalAuthentication.isEnrolledAsync();

      if (!enrolled) {
        Alert.alert(
          "Sin biometría",
          "Registra una huella o rostro en ajustes del teléfono.",
        );
        return;
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: "Autenticación requerida",
        fallbackLabel: "Usar PIN",
        disableDeviceFallback: false,
      });

      if (result.success) {
        router.replace("/(tabs)");
      } else {
        Alert.alert("Acceso denegado", "No se pudo autenticar.");
      }
    } catch (error) {
      Alert.alert("Error", "Fallo en autenticación.");
      console.log(error);
    }
  };
  console.log("LOGIN RENDERIZADO");
  return (
    <View style={styles.container}>
      <Text style={styles.title}>CafeDev ☕</Text>

      <TouchableOpacity style={styles.button} onPress={entrar}>
        <Text style={styles.text}>Entrar con biometría</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#8B5E3C",
    padding: 15,
    borderRadius: 10,
  },
  text: {
    color: "white",
    fontWeight: "bold",
  },
});
