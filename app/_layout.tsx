import { View, Text } from "react-native";
import React from "react";
import "../global.css";
import { Slot, Stack } from "expo-router";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { GestureHandlerRootView } from "react-native-gesture-handler";

const RootLAyout = () => {
  const queryClient = new QueryClient();

  return (
    <GestureHandlerRootView>
      <QueryClientProvider client={queryClient}>
      <Stack 
       screenOptions={{
        headerShown:false
       }}
      />
    </QueryClientProvider>
    </GestureHandlerRootView>
    
  );
};

export default RootLAyout;
