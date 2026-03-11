import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";

type Props = NativeStackScreenProps<RootStackParamList, "Game">;

export default function GameScreen({ navigation, route }: Props) {
  const { gameId } = route.params;

  const onScanTurn = () => {
    // TODO: Wczytaj aktualnego gracza z danych gry
    const playerId = "player-1";
    navigation.navigate("TurnScan", { gameId, playerId });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gra</Text>
      <Text style={styles.subtitle}>ID gry: {gameId}</Text>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Aktualny wynik</Text>
        <Text style={styles.infoValue}>Gracz 1: 180</Text>
        <Text style={styles.infoValue}>Gracz 2: 240</Text>
      </View>

      <Button title="Skanuj turę" onPress={onScanTurn} />

      <View style={styles.history}>
        <Text style={styles.historyTitle}>Historia tur</Text>
        <Text style={styles.historyItem}>Tura 1 - Gracz 1: 60</Text>
        <Text style={styles.historyItem}>Tura 1 - Gracz 2: 45</Text>
      </View>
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
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 4,
  },
  subtitle: {
    marginBottom: 16,
    color: "#718096",
  },
  infoBox: {
    padding: 16,
    backgroundColor: "#edf2f7",
    borderRadius: 12,
    marginBottom: 16,
  },
  infoTitle: {
    fontWeight: "700",
    marginBottom: 8,
  },
  infoValue: {
    marginBottom: 4,
  },
  history: {
    marginTop: 24,
  },
  historyTitle: {
    fontWeight: "700",
    marginBottom: 8,
  },
  historyItem: {
    marginBottom: 4,
    color: "#4a5568",
  },
});
