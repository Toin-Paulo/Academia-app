import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./src/screens/HomeScreen.js";
import AddExercicioScreen from "./src/screens/AddExercicioScreen.js";
import { ThemeProvider } from "./src/theme/ThemeContext.js";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <ThemeProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Home" component={HomeScreen} options={{title: 'Meus Exercícios'}}/>
          <Stack.Screen name="AddExercicio" component={AddExercicioScreen} options={{title: 'Novo Exercício'}} />
        </Stack.Navigator>
      </NavigationContainer>
    </ThemeProvider>
  );
}