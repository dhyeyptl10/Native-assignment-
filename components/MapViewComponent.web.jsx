import React from "react";
import { View, StyleSheet } from "react-native";
import { RADIUS } from "../constants/theme";

// Web version — renders an OpenStreetMap iframe (no native map SDK needed)
export default function MapViewComponent({ latitude, longitude }) {
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${longitude - 0.005}%2C${latitude - 0.005}%2C${longitude + 0.005}%2C${latitude + 0.005}&layer=mapnik&marker=${latitude}%2C${longitude}`;

  return (
    <View style={styles.container}>
      <iframe
        title="Survey Location"
        src={src}
        style={{ width: "100%", height: "100%", border: "none", borderRadius: RADIUS.md }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 200,
    borderRadius: RADIUS.md,
    overflow: "hidden",
    marginBottom: 20,
  },
});
