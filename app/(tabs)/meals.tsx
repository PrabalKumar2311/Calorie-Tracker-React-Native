import { FlatList, Text, View } from "react-native";
import useTheme from "../hooks/useTheme";
import { globalStyles } from "../styles/global";

const meals = [
  { id: "1", name: "Chicken & Rice", calories: 650 },
  { id: "2", name: "Paneer Wrap", calories: 520 },
  { id: "3", name: "Oats Bowl", calories: 380 },
  { id: "4", name: "Protein Shake", calories: 250 },
  { id: "5", name: "Egg Sandwich", calories: 430 },
  { id: "6", name: "Grilled Fish", calories: 410 },
  { id: "7", name: "Veg Salad", calories: 180 },
  { id: "8", name: "Turkey Burger", calories: 560 },
  { id: "9", name: "Beef Steak", calories: 700 },
  { id: "10", name: "Chicken Biryani", calories: 820 },
  { id: "11", name: "Mutton Curry", calories: 760 },
  { id: "12", name: "Dal Rice", calories: 480 },
  { id: "13", name: "Rajma Chawal", calories: 540 },
  { id: "14", name: "Chole Bhature", calories: 910 },
  { id: "15", name: "Poha", calories: 320 },
  { id: "16", name: "Upma", calories: 340 },
  { id: "17", name: "Idli Sambar", calories: 290 },
  { id: "18", name: "Masala Dosa", calories: 510 },
  { id: "19", name: "Pasta Alfredo", calories: 690 },
  { id: "20", name: "Veg Fried Rice", calories: 530 },
  { id: "21", name: "Chicken Fried Rice", calories: 650 },
  { id: "22", name: "Noodles", calories: 470 },
  { id: "23", name: "Paneer Butter Masala", calories: 620 },
  { id: "24", name: "Butter Chicken", calories: 670 },
  { id: "25", name: "Fish Curry", calories: 520 },
  { id: "26", name: "Chicken Tikka", calories: 360 },
  { id: "27", name: "Tandoori Chicken", calories: 430 },
  { id: "28", name: "Falafel Wrap", calories: 480 },
  { id: "29", name: "Caesar Salad", calories: 330 },
  { id: "30", name: "Greek Salad", calories: 270 },
  { id: "31", name: "Quinoa Bowl", calories: 420 },
  { id: "32", name: "Avocado Toast", calories: 390 },
  { id: "33", name: "French Toast", calories: 450 },
  { id: "34", name: "Pancakes", calories: 520 },
  { id: "35", name: "Waffles", calories: 560 },
  { id: "36", name: "Cheese Omelette", calories: 340 },
  { id: "37", name: "Boiled Eggs", calories: 155 },
  { id: "38", name: "Fruit Bowl", calories: 210 },
  { id: "39", name: "Smoothie Bowl", calories: 370 },
  { id: "40", name: "Peanut Butter Sandwich", calories: 460 },
  { id: "41", name: "Tuna Sandwich", calories: 410 },
  { id: "42", name: "Chicken Wrap", calories: 510 },
  { id: "43", name: "Veg Wrap", calories: 390 },
  { id: "44", name: "Pizza Margherita", calories: 780 },
  { id: "45", name: "Pepperoni Pizza", calories: 910 },
  { id: "46", name: "Veggie Pizza", calories: 730 },
  { id: "47", name: "Sushi Roll", calories: 320 },
  { id: "48", name: "Ramen", calories: 590 },
  { id: "49", name: "Pho", calories: 430 },
  { id: "50", name: "Burrito Bowl", calories: 670 },
];

export default function MealsScreen() {
  const colors = useTheme();

  return (
    <View
      style={[
        globalStyles.homeContainer,
        { backgroundColor: colors.background },
      ]}
    >
      <Text
        style={[globalStyles.title, { color: colors.text, marginBottom: 10 }]}
      >
        Meals
      </Text>

      <FlatList
        style={globalStyles.list}
        data={meals}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              backgroundColor: colors.surface,
              padding: 16,
              borderRadius: 12,
              marginBottom: 12,
            }}
          >
            <Text
              style={{
                color: colors.text,
                fontSize: 18,
                fontWeight: "600",
              }}
            >
              {item.name}
            </Text>

            <Text
              style={{
                color: colors.textSecondary,
                marginTop: 4,
              }}
            >
              {item.calories} kcal
            </Text>
          </View>
        )}
      />
    </View>
  );
}
