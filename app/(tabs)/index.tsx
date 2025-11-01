import useTheme from "@/hooks/useTheme";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const { toggleDarkMode, colors } = useTheme();
  return (
    <View style={styles.container}>
      <Text style={styles.content}>
        Edit app/index.tsx to edit this screen.
      </Text>
      <Text>Second Text</Text>
      <Pressable onPress={toggleDarkMode}>
        <Text>Theme</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5FCFF",
  },
  content: {
    fontSize: 55,
    textAlign: "center",
    margin: 5,
    color: "#333333",
    fontWeight: "bold",
    fontStyle: "italic",
    textDecorationLine: "underline",
    textShadowColor: "blue",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});
