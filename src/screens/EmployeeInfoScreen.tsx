import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { useTraining } from "../hooks/useTraining";


export default function EmployeeInfoScreen() {
  const router = useRouter();
  const { setEmployee } = useTraining();

  const [name, setName] = useState("");
  const [empId, setEmpId] = useState("");
  const [image, setImage] = useState<string | null>(null);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return Alert.alert("Permission required");

    const result = await ImagePicker.launchImageLibraryAsync({
      quality: 0.7,
    });

    if (!result.canceled) setImage(result.assets[0].uri);
  };

  const captureImage = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) return Alert.alert("Camera permission required");

    const result = await ImagePicker.launchCameraAsync({
      quality: 0.7,
    });

    if (!result.canceled) setImage(result.assets[0].uri);
  };

  const handleStart = () => {
    if (!name.trim()) return Alert.alert("Enter employee name");
    if (!empId.trim()) return Alert.alert("Enter employee ID");
    if (!image) return Alert.alert("Upload photo");

    setEmployee({ name, empId, image });
    router.push("/game");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Employee Details</Text>

      <View style={styles.card}>
        <TouchableOpacity style={styles.imageBox} onPress={pickImage}>
          {image ? (
            <Image source={{ uri: image }} style={styles.image} resizeMode="contain" />
          ) : (
            <Text style={styles.placeholder}>Upload Photo</Text>
          )}
        </TouchableOpacity>

        <View style={styles.row}>
          <TouchableOpacity style={styles.smallBtn} onPress={pickImage}>
            <Text style={styles.smallText}>Gallery</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.smallBtn} onPress={captureImage}>
            <Text style={styles.smallText}>Camera</Text>
          </TouchableOpacity>
        </View>

        <TextInput
          placeholder="Employee Name"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />

        <TextInput
          placeholder="Employee ID"
          value={empId}
          onChangeText={setEmpId}
          style={styles.input}
        />

        <TouchableOpacity style={styles.btn} onPress={handleStart}>
          <Text style={styles.btnText}>Start Test</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#EEF2F7" },
  header: { fontSize: 24, fontWeight: "700", marginBottom: 20 },
  card: { backgroundColor: "#fff", borderRadius: 16, padding: 20 },

  imageBox: {
    height: 160,
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
    overflow: "hidden",
  },
  image: { width: "100%", height: "100%" },
  placeholder: { color: "#777" },

  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 15 },
  smallBtn: {
    flex: 0.48,
    backgroundColor: "#111",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  smallText: { color: "#fff" },

  input: {
    backgroundColor: "#F9FAFB",
    padding: 14,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  btn: {
    backgroundColor: "#0A84FF",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  btnText: { color: "#fff", fontWeight: "700" },
});