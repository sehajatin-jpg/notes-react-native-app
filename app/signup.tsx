import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function SignupScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Signup</Text>

      <TextInput placeholder="Email" style={styles.input} />
      <TextInput placeholder="Password" style={styles.input} />

      <Button title="Create Account" onPress={() => router.push("/notes")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 30 },

  title: { fontSize: 28, marginBottom: 20 },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 15,
    padding: 10,
  },
});