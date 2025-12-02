import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useAuth } from "../context/AuthContext";

const unlockImg = require("../../desbloqueado.png"); 

const ForgotPassword = ({ navigation }: any) => {
  const [email, setEmail] = useState("");
  const [cargando, setCargando] = useState(false);

  const { onRequestPasswordReset } = useAuth();

  const enviarCorreo = async () => {
    if (!email.trim()) {
      Alert.alert("Error", "Ingresa tu correo electrónico.");
      return;
    }

    setCargando(true);
    const result = await onRequestPasswordReset?.(email.trim());
    setCargando(false);

    if (result?.error) {
      Alert.alert("Error", result.msg);
    } else {
      Alert.alert(
        "Correo enviado",
        "Hemos enviado instrucciones para recuperar tu contraseña."
      );
      navigation.goBack();
    }
  };

  return (
    <LinearGradient colors={["#1b1233", "#050811"]} style={styles.container}>
      <View style={styles.card}>
        <View style={styles.logoCircle}>
          <Image
            source={unlockImg}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.title}>Recuperar contraseña</Text>
        <Text style={styles.helperText}>
          Ingresa tu correo y te enviaremos un enlace para restablecer tu
          contraseña.
        </Text>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Correo electrónico</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="tu.email@ejemplo.com"
              placeholderTextColor="#777b88"
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
          </View>
        </View>

        <TouchableOpacity style={styles.primaryButton} onPress={enviarCorreo}>
          <Text style={styles.primaryButtonText}>
            {cargando ? "Enviando..." : "Enviar enlace"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.bottomLinkContainer}
        >
          <Text style={styles.bottomLinkText}>Volver al inicio de sesión</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

export default ForgotPassword;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "100%",
    maxWidth: 380,
    paddingVertical: 32,
    paddingHorizontal: 24,
    borderRadius: 28,
    backgroundColor: "rgba(8, 10, 24, 0.96)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  logoCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#ff008c",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 18,
  },
  logoImage: {
    width: 46,
    height: 46,
  },
  logoIcon: {
    fontSize: 34,
    color: "#ffffff",
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#ffffff",
    textAlign: "center",
  },
  helperText: {
    fontSize: 13,
    color: "#c0c3d1",
    textAlign: "center",
    marginTop: 6,
    marginBottom: 24,
  },
  fieldGroup: {
    marginBottom: 14,
  },
  label: {
    color: "#f5f6ff",
    fontSize: 13,
    marginBottom: 6,
  },
  inputWrapper: {
    backgroundColor: "#161926",
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  input: {
    color: "#ffffff",
    fontSize: 14,
  },
  primaryButton: {
    backgroundColor: "#ff008c",
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 12,
    marginBottom: 18,
    shadowColor: "#ff008c",
    shadowOpacity: 0.6,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 18,
    elevation: 4,
  },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "800",
    letterSpacing: 1,
  },
  bottomLinkContainer: {
    marginTop: 8,
    alignItems: "center",
  },
  bottomLinkText: {
    color: "#6fff72",
    fontSize: 12,
    textDecorationLine: "underline",
  },
});
