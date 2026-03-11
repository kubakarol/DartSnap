import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";

type Props = NativeStackScreenProps<RootStackParamList, "ReferenceScan">;

export default function ReferenceScanScreen({ navigation, route }: Props) {
  const gameId = route.params?.gameId ?? "";

  const onCapture = () => {
    // TODO: uchwycić zdjęcie/pobawić się Camera API
    // zapisać w lokalnej pamięci lub wysłać na backend
    navigation.replace("Game", { gameId });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Zrób zdjęcie pustej tarczy</Text>
      <Text style={styles.subtitle}>
        Ustaw pustą tarczę w okręgu i naciśnij przycisk poniżej.
      </Text>

      <View style={styles.placeholder}>
        <Text style={styles.placeholderText}>[Tu będzie obraz z aparatu + overlay]</Text>
      </View>

      <Button title="Zrób zdjęcie" onPress={onCapture} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 16,
    color: "#4a5568",
  },
  placeholder: {
    flex: 1,
    borderWidth: 2,
    borderColor: "#cbd5e0",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    backgroundColor: "#f7fafc",
  },
  placeholderText: {
    color: "#718096",
    textAlign: "center",
    padding: 16,
  },
});
