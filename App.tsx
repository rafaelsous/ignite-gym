import { View } from "react-native";
import {
  useFonts,
  Roboto_400Regular,
  Roboto_700Bold,
} from "@expo-google-fonts/roboto";
import { StatusBar } from "expo-status-bar";
import { GluestackUIProvider, Text } from "@gluestack-ui/themed";

export default function App() {
  const [fontsLoaded] = useFonts({
    Roboto_400Regular,
    Roboto_700Bold,
  });

  return (
    <GluestackUIProvider>
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#202024",
        }}
      >
        <StatusBar style="light" backgroundColor="transparent" translucent />
        {fontsLoaded ? (
          <Text color="white" fontSize={32} fontFamily="Roboto_700Bold">
            Home
          </Text>
        ) : (
          <View />
        )}
      </View>
    </GluestackUIProvider>
  );
}
