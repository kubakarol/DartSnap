import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";

type Props = NativeStackScreenProps<RootStackParamList, "TurnScan">;

export default function TurnScanScreen({ navigation, route }: Props) {
  const { gameId, playerId } = route.params;

  const onCapture = () => {
    // TODO: capture picture and send to backend
    const turnId = Math.random().toString(36).substring(2, 10);
    navigation.navigate("AnalysisResult", { gameId, playerId, turnId });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Skanuj turę</Text>
      <Text style={styles.subtitle}>Zrób zdjęcie tarczy z rzutkami.</Text>

      <View style={styles.placeholder}>
        <Text style={styles.placeholderText}>[Tu będzie kamera / upload zdjęcia]</Text>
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
