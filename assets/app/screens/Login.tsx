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

const musicImg = require("../../musica.png"); 
const googleImg = require("../../cromo.png");      //
const facebookImg = require("../../facebook.png");

const Login = ({ navigation }: any) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cargando, setCargando] = useState(false);

  const { onLogin } = useAuth();

  const login = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Completa todos los campos.");
      return;
    }

    setCargando(true);
    const result = await onLogin!(email, password);
    setCargando(false);

    if (result && result.error) {
      Alert.alert("Error", result.msg);
    } else {
      Alert.alert("Bienvenido", "Inicio de sesión correcto");
    }
  };

  return (
    <LinearGradient colors={["#1b1233", "#050811"]} style={styles.container}>
      <View style={styles.card}>
        <View style={styles.logoCircle}>
          <Image
            source={musicImg}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.appName}>ChichaFlow</Text>
        <Text style={styles.subtitle}>Bienvenido</Text>
        <Text style={styles.helperText}>
          Inicia sesión para continuar la fiesta
        </Text>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Correo Electrónico</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="tu@email.com"
              placeholderTextColor="#777b88"
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Contraseña</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Ingresa tu contraseña"
              placeholderTextColor="#777b88"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>
        </View>

        <TouchableOpacity
          onPress={() => navigation.navigate("ForgotPassword")}
        >
          <Text style={styles.forgotText}>¿Olvidaste tu contraseña?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.primaryButton} onPress={login}>
          <Text style={styles.primaryButtonText}>
            {cargando ? "Ingresando..." : "Iniciar Sesión"}
          </Text>
        </TouchableOpacity>

        <Text style={styles.orText}>O inicia sesión con</Text>

    <View style={styles.socialRow}>
  <TouchableOpacity style={styles.socialButton}>
    <Image
      source={googleImg}
      style={styles.socialImage}
      resizeMode="contain"
    />
  </TouchableOpacity>

  <TouchableOpacity style={styles.socialButton}>
    <Image
      source={facebookImg}
      style={styles.socialImage}
      resizeMode="contain"
    />
  </TouchableOpacity>
</View>


        <TouchableOpacity
          style={styles.bottomLinkContainer}
          onPress={() => navigation.navigate("Register")}
        >
          <Text style={styles.bottomLinkText}>
            ¿No tienes cuenta?{" "}
            <Text style={styles.bottomLinkStrong}>Regístrate</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

export default Login;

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
    fontSize: 36,
    color: "#ffffff",
  },
  appName: {
    fontSize: 26,
    fontWeight: "800",
    color: "#ffffff",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#ffffff",
    textAlign: "center",
    marginTop: 8,
  },
  helperText: {
    fontSize: 13,
    color: "#c0c3d1",
    textAlign: "center",
    marginTop: 4,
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
  forgotText: {
    color: "#6fff72",
    fontSize: 12,
    textAlign: "right",
    marginTop: 6,
    marginBottom: 18,
    textDecorationLine: "underline",
  },
  primaryButton: {
    backgroundColor: "#ff008c",
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: "center",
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
    fontWeight: "700",
  },
  orText: {
    color: "#c0c3d1",
    fontSize: 12,
    textAlign: "center",
    marginBottom: 10,
  },
  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 10,
    gap: 14,
  },
  socialButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#111321",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
    socialImage: {           
    width: 24,
    height: 24,
  },
  socialText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "700",
  },
  bottomLinkContainer: {
    marginTop: 6,
    alignItems: "center",
  },
  bottomLinkText: {
    color: "#c0c3d1",
    fontSize: 12,
  },
  bottomLinkStrong: {
    color: "#ff008c",
    fontWeight: "700",
  },
});
