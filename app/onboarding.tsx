import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/images/planora-illustration.png")} // ganti sesuai nama file kamu
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={styles.title}>Planora</Text>

      {/* Deskripsi */}
      <Text style={styles.description}>
        Alat produktif ini dirancang untuk membantu Anda mengelola tugas Anda dengan lebih baik,
        berdasarkan proyek, dan dengan mudah!
      </Text>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => router.push("/register")} // nanti diarahkan ke halaman daftar
      >
        <Text style={styles.primaryText}>Daftar Sekarang →</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => router.push("/login")}>
        <Text style={styles.secondaryText}>Sudah Punya Akun?</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
    paddingHorizontal: 30,
  },
  image: {
    width: 250,
    height: 250,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#000",
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    textAlign: "center",
    color: "#555",
    marginBottom: 40,
    lineHeight: 20,
  },
  primaryButton: {
    backgroundColor: "#7B61FF",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginBottom: 15,
  },
  primaryText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  secondaryText: {
    color: "#7B61FF",
    fontSize: 14,
    textDecorationLine: "underline",
  },
});
