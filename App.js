import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ScreenLogin from "./ScreenLogin";
import ScreenRegister from "./ScreenRegister";
import ScreenDashboard from "./ScreenDashboard";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={ScreenLogin} />
        <Stack.Screen name="Register" component={ScreenRegister} />
        <Stack.Screen name="Dashboard" component={ScreenDashboard} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
