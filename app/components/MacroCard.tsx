import { StyleSheet, Text, View } from "react-native";
import useTheme from "../hooks/useTheme";

type MacroCardProps = {
  label: string;
  value: string;
  goal: string;
  color: string;
};

export default function MacroCard({
  label,
  value,
  goal,
  color,
}: MacroCardProps) {
  const colors = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          borderLeftColor: color,
          backgroundColor: colors.macroCardBackground,
        },
      ]}
    >
      <Text style={[styles.value, { color: colors.text }]}>
        {value}
        <Text style={[styles.goal, { color: colors.text }]}>/{goal}</Text>
      </Text>

      <Text style={[styles.label, { color: colors.textSecondary }]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 16,
    width: "48%",
    borderLeftWidth: 4,
  },
  value: {
    fontSize: 30,
    fontWeight: "bold",
  },
  goal: {
    fontSize: 16,
    fontWeight: "400",
  },
  label: {
    fontSize: 15,
    marginTop: 4,
  },
});
