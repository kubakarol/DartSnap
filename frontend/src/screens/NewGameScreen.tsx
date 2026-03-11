import React, { useState } from "react";
import { View, Text, Button, StyleSheet, TextInput, ScrollView } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";

type Props = NativeStackScreenProps<RootStackParamList, "NewGame">;

type Player = {
  id: string;
  name: string;
  color: string;
};

function generateId() {
  return Math.random().toString(36).substring(2, 10);
}

export default function NewGameScreen({ navigation }: Props) {
  const [mode, setMode] = useState<"301" | "501">("301");
  const [players, setPlayers] = useState<Player[]>([
    { id: generateId(), name: "Gracz 1", color: "#e53e3e" },
    { id: generateId(), name: "Gracz 2", color: "#3182ce" },
  ]);

  const updatePlayerName = (id: string, name: string) => {
    setPlayers((prev) => prev.map((p) => (p.id === id ? { ...p, name } : p)));
  };
  const addPlayer = () => {
    setPlayers((prev) => [...prev, { id: generateId(), name: `Gracz ${prev.length + 1}`, color: "#38a169" }]);
  };

  const onStart = () => {
    // TODO: zapisz stan gry (lokalnie lub w backendzie), przejdź do skanowania referencji
    const gameId = generateId();
    navigation.navigate("ReferenceScan", { gameId });
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.label}>Tryb gry</Text>
      <View style={styles.buttonRow}>
        <Button title="301" color={mode === "301" ? "#2b6cb0" : "#718096"} onPress={() => setMode("301")} />
        <Button title="501" color={mode === "501" ? "#2b6cb0" : "#718096"} onPress={() => setMode("501")} />
      </View>

      <Text style={styles.label}>Gracze</Text>
      {players.map((player) => (
        <View key={player.id} style={styles.playerRow}>
          <View style={[styles.colorDot, { backgroundColor: player.color }]} />
          <TextInput
            style={styles.input}
            value={player.name}
            onChangeText={(text) => updatePlayerName(player.id, text)}
            placeholder="Imię"
          />
        </View>
      ))}
      <Button title="Dodaj gracza" onPress={addPlayer} />

      <View style={styles.actions}>
        <Button title="Rozpocznij grę" onPress={onStart} />
      </View>

      <Text style={styles.tip}>
        Uwaga: w tym MVP gra jest przechowywana lokalnie w pamięci aplikacji. W kolejnych etapach dodamy Firestore oraz trwałe
        przechowywanie.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
  label: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  playerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  colorDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#cbd5e0",
    padding: 8,
    borderRadius: 6,
  },
  actions: {
    marginTop: 24,
  },
  tip: {
    marginTop: 24,
    color: "#718096",
    fontSize: 12,
  },
});
