import { useUser } from "@clerk/clerk-expo";
import { Redirect, Stack } from "expo-router";

export default function AuthRoutesLayout() {
  console.log("AuthRoutesLayout");

  const { isSignedIn } = useUser();

  console.log("isSignedIn", isSignedIn);

  if (isSignedIn) {
    return <Redirect href="/(home)" />;
  }

  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
    </Stack>
  );
}
