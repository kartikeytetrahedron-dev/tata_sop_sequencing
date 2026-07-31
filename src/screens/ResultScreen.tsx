import React, { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

import { TrainingContext } from "@/src/contexts/TrainingContext";

export default function ResultScreen() {
  const router = useRouter();
  const { employee, result, reset, isReady } =
    useContext(TrainingContext);

  /* ================= LOADING FIX ================= */

  if (!isReady) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.header}>Loading Result...</Text>
      </SafeAreaView>
    );
  }

  if (!result || !employee) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.error}>No Data Found</Text>
      </SafeAreaView>
    );
  }

  const pass = result.accuracy >= 80;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Training Result</Text>

      <View style={styles.card}>
        <Image
          source={
            employee.image
              ? { uri: employee.image }
              : require("../../assets/images/icon.png")
          }
          style={styles.avatar}
        />

        <Text style={styles.name}>{employee.name}</Text>
        <Text style={styles.empId}>ID: {employee.empId}</Text>
      </View>

      <View style={styles.performanceBox}>
        <View style={styles.row}>
          <Text style={styles.label}>Score</Text>
          <Text style={styles.value}>
            {result.score} / {result.total}
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Accuracy</Text>
          <Text style={styles.value}>{result.accuracy}%</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Time Taken</Text>
          <Text style={styles.value}>{result.timeTaken}s</Text>
        </View>
      </View>

      <View
        style={[
          styles.statusBox,
          { backgroundColor: pass ? "#228B22" : "#B22222" },
        ]}
      >
        <Text style={styles.statusText}>
          {pass ? "PASSED" : "FAILED"}
        </Text>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            reset();
            router.replace("/home");
          }}
        >
          <Text style={styles.buttonText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            reset();
            router.replace("/game");
          }}
        >
          <Text style={styles.buttonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F2027",
    padding: 16,
    alignItems: "center",
  },

  header: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#132743",
    width: "100%",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    marginBottom: 20,
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },

  name: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  empId: {
    color: "#ccc",
    marginTop: 4,
  },

  performanceBox: {
    width: "100%",
    backgroundColor: "#1a374d",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 6,
  },

  label: {
    color: "#aaa",
  },

  value: {
    color: "#fff",
    fontWeight: "700",
  },

  statusBox: {
    width: "100%",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },

  statusText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  buttonRow: {
    flexDirection: "row",
    gap: 12,
  },

  button: {
    backgroundColor: "#1e90ff",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },

  error: {
    color: "#fff",
    fontSize: 18,
  },
});