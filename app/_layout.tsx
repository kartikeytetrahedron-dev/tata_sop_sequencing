import React from "react";
import { Slot } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { TrainingProvider } from "@/src/contexts/TrainingContext";

export default function RootLayout() {
  return (
    <GestureHandlerRootView>
      <TrainingProvider>
        <Slot />
      </TrainingProvider>
    </GestureHandlerRootView>
  );
}
