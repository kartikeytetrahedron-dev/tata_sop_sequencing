import React, { useEffect } from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { useRouter } from "expo-router";
export default function SplashScreen() {
  const router = useRouter();
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/home");
      // change route if needed
    }, 2000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/images/Tata_Motors.png")}
        style={styles.logo}
        resizeMode="contain"
      />
      <Text style={styles.title}>Digital Simulation</Text>
      <Text style={styles.subTitle}>SOP Sequencing</Text>
      <View style={styles.footer}>
        <Text style={styles.powered}>Powered by</Text>
        <Image
          source={require("@/assets/images/Tetrahedron.png")}
          style={styles.tetra}
          resizeMode="contain"
        />
        <Text style={styles.powered}>Tetrahedron Manufacturing Services Pvt. Ltd.</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  logo: { width: 240, height: 120, marginBottom: 20 },
  title: { fontSize: 20, fontWeight: "600", textAlign: "center",marginBottom:10 },
  subTitle: { fontSize: 26, fontWeight: "600", textAlign: "center",color:"#0010a5ff" },
  footer: { position: "absolute", bottom: 40, alignItems: "center" },
  powered: { fontSize: 12, marginBottom: 5, color: "#555" },
  tetra: { width: 140, height: 60 },
});
