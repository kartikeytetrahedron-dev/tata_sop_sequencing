import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter, useFocusEffect } from "expo-router";
import { exportAllToPDF, exportOneToPDF } from "../utils/export";

const STORAGE_KEY = "sop_sequencing";

export default function HomeScreen() {
  const router = useRouter();

  const [data, setData] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  /* ================= LOAD DATA (AUTO REFRESH) ================= */

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    try {
      const res = await AsyncStorage.getItem(STORAGE_KEY);

      console.log("STORAGE RAW:", res); // debug

      if (!res) {
        setData([]);
        setFiltered([]);
        return;
      }

      const parsed = JSON.parse(res);

      if (!Array.isArray(parsed)) {
        setData([]);
        setFiltered([]);
        return;
      }

      setData(parsed);
      setFiltered(parsed);
    } catch (e) {
      console.log("Load error:", e);
      setData([]);
      setFiltered([]);
    }
  };

  /* ================= SEARCH ================= */

  const handleSearch = (text: string) => {
    setSearch(text);

    const filteredData = data.filter((item) =>
      JSON.stringify(item).toLowerCase().includes(text.toLowerCase())
    );

    setFiltered(filteredData);
  };

  /* ================= EXPORT ================= */

const exportOne = (item: any) => {
  exportOneToPDF(item);
};

const exportAll = () => {
  exportAllToPDF(data);
};

  /* ================= ITEM ================= */

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <View>
        <Text style={styles.name}>
          {item.employee?.name || "Employee"}
        </Text>
        <Text style={styles.sub}>
          {item.employee?.empId || "ID"}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.exportBtn}
        onPress={() => exportOne(item)}
      >
        <Text style={styles.exportText}>Export</Text>
      </TouchableOpacity>
    </View>
  );

  /* ================= UI ================= */

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <Text style={styles.header}>SOP Sequencing</Text>

      {/* SEARCH */}
      <TextInput
        placeholder="Search employee..."
        value={search}
        onChangeText={handleSearch}
        style={styles.search}
      />

      {/* EXPORT ALL */}
      {data.length > 0 && (
        <TouchableOpacity style={styles.exportAll} onPress={exportAll}>
          <Text style={styles.exportAllText}>Export All</Text>
        </TouchableOpacity>
      )}

      {/* LIST */}
      {filtered.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No result found</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(_, i) => i.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      )}

      {/* START BUTTON */}
      <TouchableOpacity
        style={styles.startBtn}
        onPress={() => router.push("/employee")}
      >
        <Text style={styles.startText}>Start Test</Text>
      </TouchableOpacity>
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F5F7FA",
  },

  header: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 15,
    color: "#090185ff",
    textAlign: "center",
  },

  search: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },

  exportAll: {
    backgroundColor: "#111",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: "center",
  },

  exportAllText: {
    color: "#fff",
    fontWeight: "600",
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  name: {
    fontSize: 16,
    fontWeight: "600",
  },

  sub: {
    fontSize: 12,
    color: "#666",
  },

  exportBtn: {
    backgroundColor: "#0A84FF",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },

  exportText: {
    color: "#fff",
    fontWeight: "600",
  },

  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyText: {
    fontSize: 16,
    color: "#777",
  },

  startBtn: {
    backgroundColor: "#0A84FF",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginTop: 10,
  },

  startText: {
    color: "#fff",
    fontWeight: "600",
    textAlign: "center",
  },
});