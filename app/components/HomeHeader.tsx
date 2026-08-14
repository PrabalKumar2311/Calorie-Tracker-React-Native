import { Text } from "react-native";
import useTheme from "../hooks/useTheme";
import { globalStyles } from "../styles/global";

export default function HomeHeader() {
  const colors = useTheme();
  const date = new Date().toLocaleDateString();

  return (
    <Text style={[globalStyles.date, { color: colors.textSecondary }]}>
      {" "}
      {date}
    </Text>
  );
}
