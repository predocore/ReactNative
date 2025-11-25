import { View, Text, Button } from "react-native";
import { useContext } from "react";
import { AuthContext } from "@/src/contexts/AuthContext";
import { useRouter } from "expo-router";

export default function LoginScreen() {
  const { login } = useContext(AuthContext);
  const router = useRouter();

  const handleLogin = () => {
    login({ name: "Usuário Exemplo" });
    router.push("/(tabs)");
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Tela de Login</Text>
      <Button title="Entrar" onPress={handleLogin} />
    </View>
  );
}
