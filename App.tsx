import React from "react";
import { Button } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { AuthProvider, useAuth } from "./assets/app/context/AuthContext";

import ForgotPassword from "./assets/app/screens/ForgotPassword";
import Home from "./assets/app/screens/Home";
import Login from "./assets/app/screens/Login";
import Register from "./assets/app/screens/Register";


export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
  Home: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <AuthProvider>
      <Layout />
    </AuthProvider>
  );
}

const Layout: React.FC = () => {
  const { authState, onLogout } = useAuth();

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {authState?.authenticated ? (
          <Stack.Screen
            name="Home"
            component={Home}
            options={{
              headerShown: true,
              headerRight: () => (
                <Button title="Sign Out" onPress={() => onLogout?.()} />
              ),
            }}
          />
        ) : (
          <>
            <Stack.Screen
              name="Login"
              component={Login}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Register"
              component={Register}
              options={{ headerShown: true, title: "Crear Cuenta" }}
            />
            <Stack.Screen
              name="ForgotPassword"
              component={ForgotPassword}
              options={{ headerShown: true, title: "Recuperar contraseña" }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
