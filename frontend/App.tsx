import "react-native-gesture-handler";
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";

import HomeScreen from "./src/screens/HomeScreen";
import NewGameScreen from "./src/screens/NewGameScreen";
import ReferenceScanScreen from "./src/screens/ReferenceScanScreen";
import GameScreen from "./src/screens/GameScreen";
import TurnScanScreen from "./src/screens/TurnScanScreen";
import AnalysisResultScreen from "./src/screens/AnalysisResultScreen";

export type RootStackParamList = {
  Home: undefined;
  NewGame: undefined;
  ReferenceScan: { gameId: string } | undefined;
  Game: { gameId: string };
  TurnScan: { gameId: string; playerId: string };
  AnalysisResult: { gameId: string; playerId: string; turnId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="NewGame" component={NewGameScreen} options={{ title: "Nowa gra" }} />
        <Stack.Screen name="ReferenceScan" component={ReferenceScanScreen} options={{ title: "Skanuj tarczę" }} />
        <Stack.Screen name="Game" component={GameScreen} options={{ title: "Gra" }} />
        <Stack.Screen name="TurnScan" component={TurnScanScreen} options={{ title: "Skanuj turę" }} />
        <Stack.Screen name="AnalysisResult" component={AnalysisResultScreen} options={{ title: "Wynik analizy" }} />
      </Stack.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}
