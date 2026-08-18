import { StyleSheet } from "react-native";

export const colors = {
  background: "#1a1a2e",
  header: "#242444",
  surface: "#2a2a4a",
  primary: "#4fc3f7",
  text: "#ffffff",
  textSecondary: "#a0a0b0",
  alert: "#ff5252",
};

export const globalStyles = StyleSheet.create({
  homeContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 96,
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
  },

  list: {
    flex: 1,
    // paddingHorizontal: 20,
  },

  title: {
    fontSize: 38,
    fontWeight: "bold",
    marginBottom: 10,
  },

  date: {
    fontSize: 26,
    fontWeight: "700",
  },
  sectionTitle: {
    fontSize: 32,
    fontWeight: "600",
  },
});
