import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import axios from "axios";
import { API_URL, useAuth } from "../context/AuthContext";

const bg = require("../../reproductor-de-musica.png");

const Home: React.FC = () => {
  const [users, setUsers] = useState<any[]>([]);
  const { onLogout } = useAuth();

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const result = await axios.get(`${API_URL}/users`);
        setUsers(result.data);
      } catch (e: any) {
        alert(e.message ?? "Error al cargar usuarios");
      }
    };
    loadUsers();
  }, []);

  const handleLogout = async () => {
    await onLogout?.();
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.appTitle}>ChichaFlow</Text>
      <Text style={styles.apiInfo}>Usuarios registrados en la app</Text>

      <ImageBackground
        source={bg}
        style={styles.background}
        imageStyle={styles.backgroundImage}
      >
        <View style={styles.overlay}>
          <ScrollView contentContainerStyle={styles.listContainer}>
            {users.map((user) => (
              <View key={user._id} style={styles.card}>
                {user.username && (
                  <>
                    <Text style={styles.cardLabel}>Usuario</Text>
                    <Text style={styles.cardText}>{user.username}</Text>
                  </>
                )}

                <Text style={styles.cardLabel}>Email</Text>
                <Text style={styles.cardText}>
                  {user.email ?? "Sin correo registrado"}
                </Text>
              </View>
            ))}

            {users.length === 0 && (
              <Text style={styles.emptyText}>
                No hay usuarios para mostrar.
              </Text>
            )}
          </ScrollView>
        </View>
      </ImageBackground>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Cerrar sesión</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#020617",
    paddingTop: 40,
    paddingHorizontal: 16,
  },
  appTitle: {
    color: "#e5e7eb",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },
  apiInfo: {
    color: "#9ca3af",
    fontSize: 12,
    textAlign: "center",
    marginBottom: 12,
  },
  background: {
    flex: 1,
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 16,
  },
  backgroundImage: {
    resizeMode: "cover",
    opacity: 0.75,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(15,23,42,0.82)",
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  listContainer: {
    paddingBottom: 20,
    gap: 12,
  },
  card: {
    backgroundColor: "rgba(15,23,42,0.96)",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "rgba(148,163,184,0.4)",
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  cardLabel: {
    color: "#9ca3af",
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  cardText: {
    color: "#f1f5f9",
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 6,
  },
  emptyText: {
    color: "#9ca3af",
    fontSize: 13,
    textAlign: "center",
    marginTop: 16,
  },
  logoutButton: {
    backgroundColor: "#ef4444",
    borderRadius: 999,
    paddingVertical: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  logoutText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 14,
  },
});
