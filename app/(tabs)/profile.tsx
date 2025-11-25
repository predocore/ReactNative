import { View, Text, Button } from "react-native";
import { useContext } from "react";
import { AuthContext } from "@/src/contexts/AuthContext";
import { useRouter } from "expo-router";

export default function ProfileScreen() {
  const { user, logout } = useContext(AuthContext);
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>👤 Perfil</Text>
      <Text>{user ? `Olá, ${user.name}` : "Usuário não logado"}</Text>
      <Button title="Sair" onPress={() => { logout(); router.push("/login"); }} />
    </View>
  );
}
