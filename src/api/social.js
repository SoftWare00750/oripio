import * as AppleAuthentication from "expo-apple-authentication";
import { TurboModuleRegistry } from "react-native";

export async function getSocialProfile(provider) {
  if (provider === "apple") {
    const c = await AppleAuthentication.signInAsync({
      requestedScopes: [
        AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
        AppleAuthentication.AppleAuthenticationScope.EMAIL,
      ],
    });
    return { provider, sub: c.user, email: c.email, name: c.fullName?.givenName };
  }
  const webClientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
  if (!webClientId) throw new Error("Google sign-in isn't set up yet.");
  // Loaded lazily: the native module is missing in Expo Go.
  if (!TurboModuleRegistry.get("RNGoogleSignin")) {
  throw new Error("Google sign-in needs the installed app, not Expo Go.");
}
  const { GoogleSignin } = require("@react-native-google-signin/google-signin");
  GoogleSignin.configure({ webClientId });
  await GoogleSignin.hasPlayServices();
  const res = await GoogleSignin.signIn();
  if (res.type !== "success") return null;
  const u = res.data.user;
  return { provider, sub: u.id, email: u.email, name: u.name };
}
