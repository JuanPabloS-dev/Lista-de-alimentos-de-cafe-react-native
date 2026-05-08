import { CameraView, useCameraPermissions } from "expo-camera";
import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();

  if (!permission) return null;

  if (!permission.granted) {
    return (
      <View>
        <TouchableOpacity onPress={requestPermission}>
          <Text>Dar permiso</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <CameraView style={{ flex: 1 }} facing="back" />

      <TouchableOpacity
        onPress={() => router.back()}
        style={{
          position: "absolute",
          bottom: 50,
          alignSelf: "center",
          backgroundColor: "white",
          padding: 20,
          borderRadius: 50,
          marginBottom: 20,
        }}
      >
        <Text>Salir</Text>
      </TouchableOpacity>
    </View>
  );
}
