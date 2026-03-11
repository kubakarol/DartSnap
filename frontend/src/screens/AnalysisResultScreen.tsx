import React, { useState } from "react";
import { View, Text, Button, StyleSheet, TextInput, FlatList } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";

type Props = NativeStackScreenProps<RootStackParamList, "AnalysisResult">;

type DetectedThrow = {
  x: number;
  y: number;
  sector: string;
  multiplier: number;
  points: number;
  confidence: number;
};

export default function AnalysisResultScreen({ navigation, route }: Props) {
  const { gameId, playerId, turnId } = route.params;

  const [points, setPoints] = useState(60);
  const [throws, setThrows] = useState<DetectedThrow[]>([
    { x: 100, y: 100, sector: "20", multiplier: 3, points: 60, confidence: 0.8 },
  ]);

  const onConfirm = () => {
    // TODO: wysyłka potwierdzenia do backendu + zapis punktów
    navigation.navigate("Game", { gameId });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Wynik analizy</Text>
      <Text style={styles.subtitle}>Sprawdź wykryte trafienia i skoryguj wynik.</Text>

      <FlatList
        data={throws}
        keyExtractor={(_, idx) => idx.toString()}
        renderItem={({ item }) => (
          <View style={styles.throwRow}>
            <Text style={styles.throwText}>
              sektor {item.sector} ×{item.multiplier} = {item.points}
            </Text>
            <Text style={styles.throwConfidence}>{Math.round(item.confidence * 100)}% pewności</Text>
          </View>
        )}
      />

      <View style={styles.summary}>
        <Text style={styles.summaryLabel}>Suma punktów</Text>
        <TextInput
          style={styles.input}
          value={points.toString()}
          keyboardType="numeric"
          onChangeText={(text) => setPoints(Number(text) || 0)}
        />
      </View>

      <Button title="Zatwierdź turę" onPress={onConfirm} />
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
  throwRow: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  throwText: {
    fontSize: 16,
  },
  throwConfidence: {
    fontSize: 12,
    color: "#718096",
    marginTop: 4,
  },
  summary: {
    marginVertical: 16,
  },
  summaryLabel: {
    fontWeight: "700",
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e0",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
  },
});
