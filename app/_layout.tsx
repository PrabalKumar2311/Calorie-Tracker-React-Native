import { BlurView } from "expo-blur";
import { Stack } from "expo-router";
import useTheme from "./hooks/useTheme";

export default function RootLayout() {
  const colors = useTheme();

  return (
    <>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.background,
          },
          headerTintColor: colors.text,
          headerTitleStyle: {
            color: colors.text,
          },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>

      <BlurView
        intensity={50}
        tint={colors.isDark === "dark" ? "dark" : "light"}
        style={{
          position: "absolute",
          top: 0,
          left: "-10%",
          width: "120%",
          height: 50,
          borderRadius: 10,
          justifyContent: "center",
          alignItems: "center",
          overflow: "hidden",
        }}
      ></BlurView>
    </>
  );
}
