import { Colors } from "@/constants/Colors";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text
        style={{
          color: Colors.secondaryLight,
        }}
      >
        Edit app/(home)/index.tsx to edit this screen.
      </Text>
    </View>
  );
}
