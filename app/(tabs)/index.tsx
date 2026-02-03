import React, { useState } from "react";
import {
  Alert,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [captcha, setCaptcha] = useState("2W2MF");
  const [captchaInput, setCaptchaInput] = useState("");

  const refreshCaptcha = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let newCaptcha = "";
    for (let i = 0; i < 5; i++) {
      newCaptcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptcha(newCaptcha);
  };

  const handleLogin = () => {
    if (captcha !== captchaInput) {
      Alert.alert("Error", "Invalid captcha");
      return;
    }

    Alert.alert("Success", "Redirecting to Dashboard...");
    // In React Native, you would use navigation.navigate('Dashboard') here
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.loginCard}>
        <Text style={styles.title}>Sign in</Text>

        <TextInput
          style={styles.input}
          placeholder="Username"
          value={username}
          onChangeText={setUsername}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry // This makes it a password field
        />

        {/* CAPTCHA ROW */}
        <View style={styles.captchaRow}>
          <View style={styles.captchaBox}>
            <Text style={styles.captchaText}>{captcha}</Text>
          </View>
          <TouchableOpacity onPress={refreshCaptcha} style={styles.refreshBtn}>
            <Text style={styles.refreshIcon}>↻</Text>
          </TouchableOpacity>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Enter captcha"
          value={captchaInput}
          onChangeText={setCaptchaInput}
        />

        <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
          <Text style={styles.loginBtnText}>Sign in</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.forgot}>Forgot password?</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
    alignItems: "center",
  },
  loginCard: {
    width: "85%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    elevation: 5, // Adds shadow on Android
    shadowColor: "#000", // Adds shadow on iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    borderRadius: 5,
    marginBottom: 15,
  },
  captchaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  captchaBox: {
    backgroundColor: "#eee",
    padding: 10,
    borderRadius: 5,
    flex: 1,
    alignItems: "center",
  },
  captchaText: {
    fontSize: 20,
    fontWeight: "bold",
    letterSpacing: 5,
    fontStyle: "italic",
  },
  refreshBtn: {
    marginLeft: 10,
    padding: 10,
  },
  refreshIcon: {
    fontSize: 24,
  },
  loginBtn: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 5,
    alignItems: "center",
    marginTop: 10,
  },
  loginBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  forgot: {
    color: "#007AFF",
    textAlign: "center",
    marginTop: 15,
  },
});
