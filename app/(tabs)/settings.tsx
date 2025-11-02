import { createSettingsStyles } from "@/assets/styles/settings.style";
import useTheme from "@/hooks/useTheme";
import React from "react";
import { Text, View } from "react-native";

function Settings() {
  const { colors } = useTheme();
  const settingsStyles = createSettingsStyles(colors);

  return (
    <View>
      <Text> Settings </Text>
    </View>
  );
}

export default Settings;
