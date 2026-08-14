import { Text, View } from "react-native";
import useTheme from "../hooks/useTheme";
import { globalStyles } from "../styles/global";

export default function MealsScreen() {
  const colors = useTheme();

  return (
    <View
      style={[
        globalStyles.homeContainer,
        { backgroundColor: colors.background },
      ]}
    >
      <Text style={[globalStyles.title, { color: colors.text }]}>Meals</Text>
    </View>
  );
}
