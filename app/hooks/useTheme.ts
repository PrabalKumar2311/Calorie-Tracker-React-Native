import { useColorScheme } from "react-native";

export default function useTheme() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  return {
    isDark: isDark ? "dark" : "light",
    background: colorScheme === "dark" ? "#0b0b0b" : "#ffffff",
    header: colorScheme === "dark" ? "#0b0b0b" : "#ffffff",
    surface: colorScheme === "dark" ? "#1a1a1a" : "#ededed",
    primary: "#c0d100",
    text: colorScheme === "dark" ? "#ffffff" : "#000000",
    textSecondary: colorScheme === "dark" ? "#757575" : "#666666",
    alert: "#ff1744",
    macroCardBackground: colorScheme === "dark" ? "#16213e" : "#e7e7e7",
  };
}
