import { Link } from "expo-router";
import { ScrollView, Text } from "react-native";
import HomeHeader from "../components/HomeHeader";
import MacroGrid from "../components/MacroGrid";
import useTheme from "../hooks/useTheme";
import { globalStyles } from "../styles/global";

export default function Index() {
  const colors = useTheme();

  return (
    <ScrollView
      style={[
        globalStyles.homeContainer,
        { backgroundColor: colors.background },
      ]}
    >
      <Text style={[globalStyles.title, { color: colors.text }]}>
        MacroZone
        <HomeHeader />
      </Text>

      <MacroGrid />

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
    </ScrollView>
  );
}
