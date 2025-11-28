import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useAuth } from "../context/AuthContext";

const Registro = ({ navigation }: any) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cargando, setCargando] = useState(false);

  const { onRegister } = useAuth();

  const validar = () => {
    const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
    const correoValido = /\S+@\S+\.\S+/;
    const tieneNumero = /\d/;

    if (!soloLetras.test(username.trim())) {
      Alert.alert(
        "Error",
        "El nombre de usuario solo debe contener letras y espacios."
      );
      return false;
    }

    if (!correoValido.test(email.trim())) {
      Alert.alert("Error", "Ingresa un correo válido.");
      return false;
    }

    if (password.trim().length < 6 || !tieneNumero.test(password)) {
      Alert.alert(
        "Error",
        "La contraseña debe tener mínimo 6 caracteres y al menos un número."
      );
      return false;
    }

    return true;
  };

  const registrarUsuario = async () => {
    if (!validar()) return;

    try {
      setCargando(true);

      const result = await onRegister?.(email, password, username);

      if (result && result.error) {
        Alert.alert("Error", result.msg);
      } else {
        Alert.alert(
          "Correcto",
          "Usuario registrado. Ahora puedes iniciar sesión."
        );
        navigation.navigate("Login");
      }
    } catch (e) {
      Alert.alert("Error", "No se pudo conectar con el servidor");
    } finally {
      setCargando(false);
    }
  };

  return (
    <LinearGradient colors={["#111627", "#050811"]} style={styles.container}>
      <View style={styles.card}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoIcon}>♪</Text>
        </View>

        <Text style={styles.title}>Crea tu cuenta</Text>
        <Text style={styles.helperText}>
          ¡Únete a la fiesta de la música chicha!
        </Text>

        {/* Nombre de usuario */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Nombre de usuario</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Tu nombre artístico"
              placeholderTextColor="#777b88"
              value={username}
              onChangeText={setUsername}
            />
          </View>
        </View>

        {/* Correo electrónico */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Correo electrónico</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="tu.correo@ejemplo.com"
              placeholderTextColor="#777b88"
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
          </View>
        </View>

        {/* Contraseña */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Contraseña</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Crea tu contraseña segura"
              placeholderTextColor="#777b88"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={registrarUsuario}
        >
          <Text style={styles.primaryButtonText}>
            {cargando ? "Creando cuenta..." : "REGISTRARSE"}
          </Text>
        </TouchableOpacity>

        <Text style={styles.orText}>O conéctate con</Text>

        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialButton}>
            <Text style={styles.socialText}>G</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialButton}>
            <Text style={styles.socialText}>f</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialButton}>
            <Text style={styles.socialText}></Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={() => navigation.navigate("Login")}
          style={styles.bottomLinkContainer}
        >
          <Text style={styles.bottomLinkText}>
            ¿Ya tienes una cuenta?{" "}
            <Text style={styles.bottomLinkStrong}>Inicia sesión</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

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
    backgroundColor: "#ffd700",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 18,
  },
  logoIcon: {
    fontSize: 36,
    color: "#000000",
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
  socialText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "700",
  },
  bottomLinkContainer: {
    marginTop: 8,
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

export default Registro;
