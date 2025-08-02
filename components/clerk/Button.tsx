import React from "react";
import {
  Pressable,
  PressableProps,
  StyleSheet,
  Text,
  ViewStyle,
} from "react-native";

export default function Button({ children, style, ...props }: PressableProps) {
  return (
    <Pressable style={[styles.container, style as ViewStyle]} {...props}>
      {typeof children === "string" ? (
        <Text style={styles.text}>{children}</Text>
      ) : (
        children
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 14,
    width: "100%",
  },
  text: {
    textAlign: "center",
    fontWeight: "500",
  },
});
