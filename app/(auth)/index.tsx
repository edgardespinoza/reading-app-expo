import Button from "@/components/clerk/Button";
import Text from "@/components/clerk/Text";
import { Colors } from "@/constants/Colors";
import useI18n from "@/hooks/usei18n";
import { isClerkAPIResponseError, useSignIn, useSSO } from "@clerk/clerk-expo";
import { ClerkAPIError } from "@clerk/types";
import * as AuthSession from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";
import LottieView from "lottie-react-native";
import React from "react";
import { Image, SafeAreaView, StyleSheet, View } from "react-native";

WebBrowser.maybeCompleteAuthSession();

export default function Auth() {
  const { startSSOFlow } = useSSO();
  const { setActive, signIn } = useSignIn();
  const { t } = useI18n();

  const [errors, setErrors] = React.useState<ClerkAPIError[]>([]);

  const handleSignInWithGoogle = async () => {
    try {
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy: "oauth_google",
        redirectUrl: AuthSession.makeRedirectUri(),
      });

      if (createdSessionId) {
        setActive!({ session: createdSessionId });
      } else {
        //there is not session
      }
    } catch (error) {
      if (isClerkAPIResponseError(error)) {
        setErrors(error.errors);
      } else {
        console.log(error);
      }
    }
  };

  const handleSignInWithPassKey = async () => {
    try {
      const signInAttempt = await signIn?.authenticateWithPasskey({
        flow: "discoverable",
      });

      if (signInAttempt?.status === "complete") {
        await setActive!({ session: signInAttempt.createdSessionId });
      } else {
        //there is not session
      }
    } catch (error) {
      if (isClerkAPIResponseError(error)) {
        setErrors(error.errors);
      } else {
        console.log(error);
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.viewContainer}>
        <View style={{ flex: 0.1 }} />
        <View style={styles.containerLogo}>
          <LottieView
            source={require("@/assets/lotties/enter-password.json")}
            style={styles.animation}
            autoPlay
            loop={false}
          />

          <Text style={styles.textTitle}>{t("appName")}</Text>
          <Text>{t("appDescription")}</Text>
          {errors.length > 0 && (
            <View>
              {errors.map((error, index) => (
                <Text key={index} style={{ color: "red" }}>
                  {"error"}: {t(error.message)}
                </Text>
              ))}
            </View>
          )}
        </View>
        <View style={{ flex: 1 }} />
        <Button
          style={styles.buttonContainer}
          onPress={handleSignInWithPassKey}
        >
          {t("signInWithPasskey")}
        </Button>
        <Button style={styles.buttonContainer} onPress={handleSignInWithGoogle}>
          <Image
            source={require("@/assets/images/google-icon.png")}
            style={{ width: 20, height: 20 }}
            resizeMode="contain"
          />
          <Text style={styles.textButton}>{t("signInWithGoogle")}</Text>
        </Button>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primaryDark,
    paddingBottom: 30,
  },
  viewContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  containerLogo: {
    gap: 20,
    alignItems: "center",
  },
  logo: {
    width: 100,
    height: 100,
  },
  textTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: Colors.light.textInverted,
  },
  buttonContainer: {
    backgroundColor: Colors.light.background,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
    gap: 10,
  },
  textButton: {
    fontWeight: "500",
    color: Colors.light.textPrimary,
  },
  animation: {
    width: 300,
    height: 300,
  },
});
