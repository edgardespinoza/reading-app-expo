// components/SplashScreen.tsx
import { Colors } from "@/constants/Colors";
import * as NavigationBar from "expo-navigation-bar";
import { setStatusBarHidden } from "expo-status-bar";
import LottieView from "lottie-react-native";
import React, { useEffect, useRef } from "react";
import { Animated, Platform, StyleSheet } from "react-native";

type SplashScreenProp = {
  onAnimationFinish: () => void;
};

export default function SplashScreenComponent({
  onAnimationFinish,
}: SplashScreenProp) {
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (Platform.OS === "android") {
      NavigationBar.setVisibilityAsync("hidden");
      setStatusBarHidden(true, "slide");
    }
    return () => {
      if (Platform.OS === "android") {
        NavigationBar.setVisibilityAsync("visible");
        setStatusBarHidden(false, "slide");
      }
    };
  }, []);

  const handleLottieFinish = () => {
    // Start slide animation when Lottie finishes
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 800,
      useNativeDriver: true,
    }).start(() => {
      // Call the parent callback after slide animation completes
      onAnimationFinish();
    });
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
        },
      ]}
    >
      <LottieView
        source={require("@/assets/lotties/splash.json")}
        autoPlay
        loop={false}
        onAnimationFinish={handleLottieFinish}
        style={styles.lottie}
        resizeMode="contain"
        hardwareAccelerationAndroid
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2,
  },
  lottie: {
    width: "100%",
    height: "100%",
  },
});
