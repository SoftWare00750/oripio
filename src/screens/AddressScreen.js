import React, { useState } from "react";
import { TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Button from "../components/Button";
import ScreenHeader from "../components/ScreenHeader";
import { useAuth } from "../context/AuthContext";
import { colors } from "../theme/colors";

export default function AddressScreen({ navigation }) {
  const { user, updateAddress } = useAuth();
  const [address, setAddress] = useState(user?.address || "");
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top"]}>
      <ScreenHeader title="Delivery Address" />
      <View style={{ padding: 24, gap: 16 }}>
        <TextInput value={address} onChangeText={setAddress} placeholder="Street, area, city" multiline
          style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 14 }} />
        <Button title="Save address" disabled={!address.trim()}
          onPress={() => updateAddress(address.trim()).then(() => navigation.goBack())} />
      </View>
    </SafeAreaView>
  );
}
