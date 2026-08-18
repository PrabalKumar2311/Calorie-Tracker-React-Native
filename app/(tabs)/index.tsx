import { ScrollView, Text } from "react-native";
import RecentMeals from "../components/ RecentMeals";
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

      {/* <MealItem name={""} calories={0} protein={0} carbs={0} fat={0} /> */}

      <RecentMeals />

      {/* <Link
        href="/meals"
        style={{
          color: colors.primary,
          fontSize: 20,
          marginTop: 20,
        }}
      >
        Go to Meals
      </Link> */}
    </ScrollView>
  );
}
