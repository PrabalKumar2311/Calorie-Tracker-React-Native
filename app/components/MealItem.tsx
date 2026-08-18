import { StyleSheet, Text, View } from "react-native";
import useTheme from "../hooks/useTheme";

type MealItemProps = {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
};

export default function MealItem({
  name,
  calories,
  protein,
  carbs,
  fat,
}: MealItemProps) {
  const colors = useTheme();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.macroCardBackground },
      ]}
    >
      <Text style={[styles.name, { color: colors.text }]}>{name}</Text>
      <Text style={[styles.macros, { color: colors.text }]}>
        {calories}cal {protein}g {carbs}g {fat}g
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 10,
    padding: 16,
    marginVertical: 6,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  name: {
    fontSize: 20,
    fontWeight: "600",
  },
  macros: {
    fontSize: 13,
    marginTop: 4,
  },
});
