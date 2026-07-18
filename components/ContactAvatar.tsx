import React, { FC } from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS, RADIUS } from "../constants/theme";

const PALETTE = ["#4F46E5", "#0EA5E9", "#F59E0B", "#16A34A", "#DB2777", "#7C3AED"];

function colorForName(name: string = ""): string {
  const idx = name.charCodeAt(0) % PALETTE.length;
  return PALETTE[idx >= 0 ? idx : 0];
}

interface ContactAvatarProps {
  name: string;
  size?: number;
}

const ContactAvatar: FC<ContactAvatarProps> = ({ name, size = 44 }) => {
  const initial = name ? name.trim().charAt(0).toUpperCase() : "?";
  const bg = colorForName(name || "?");
  
  return (
    <View
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: bg },
      ]}
    >
      <Text style={[styles.text, { fontSize: size * 0.4 }]}>{initial}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  circle: { alignItems: "center", justifyContent: "center" },
  text: { color: COLORS.white, fontWeight: "700" },
});

export default ContactAvatar;
