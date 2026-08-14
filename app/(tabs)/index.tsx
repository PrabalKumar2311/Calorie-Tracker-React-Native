import { Link } from "expo-router";
import { Text, View } from "react-native";
import HomeHeader from "../components/HomeHeader";
import useTheme from "../hooks/useTheme";
import { globalStyles } from "../styles/global";

export default function Index() {
  const colors = useTheme();

  return (
    <View
      style={[
        globalStyles.homeContainer,
        { backgroundColor: colors.background },
      ]}
    >
      <Text style={[globalStyles.title, { color: colors.text }]}>
        MacroZone
        <HomeHeader />
      </Text>

      <Link
        href="/meals"
        style={{
          color: colors.primary,
          fontSize: 20,
          marginTop: 20,
        }}
      >
        Go to Meals
      </Link>
    </View>
  );
}
