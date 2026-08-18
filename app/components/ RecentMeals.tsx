import { Text, View } from "react-native";
import useTheme from "../hooks/useTheme";
import { globalStyles } from "../styles/global";
import MealItem from "./MealItem";

export default function RecentMeals() {
  const colors = useTheme();
  return (
    <View style={{ marginTop: 30 }}>
      <Text
        style={[
          globalStyles.sectionTitle,
          { color: colors.text, marginBottom: 4 },
        ]}
      >
        Recent Meals
      </Text>
      <MealItem
        name="Chicken & Rice"
        calories={540}
        protein={45}
        carbs={50}
        fat={12}
      />
      <MealItem
        name="Protein Shake"
        calories={280}
        protein={30}
        carbs={20}
        fat={8}
      />
      <MealItem
        name="Salmon Salad"
        calories={430}
        protein={35}
        carbs={10}
        fat={25}
      />
    </View>
  );
}
