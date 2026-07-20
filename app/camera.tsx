import React, { useRef, useState, FC } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  Alert,
  ActivityIndicator,
  ViewStyle,
} from "react-native";
import { CameraView, useCameraPermissions, CameraPermissionStatus } from "expo-camera";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Header from "../components/Header";
import { useSurvey } from "../context/SurveyContext";
import { COLORS, SPACING, RADIUS, SHADOW_SM } from "../constants/theme";

interface CameraRef {
  takePictureAsync: (options: { quality: number }) => Promise<{ uri: string }>;
}

const CameraScreen: FC = () => {
  const router = useRouter();
  const { draft, updateDraft } = useSurvey();
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<"back" | "front">("back");
  const [opening, setOpening] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const cameraRef = useRef<CameraView>(null);

  async function handleOpenCamera(): Promise<void> {
    setOpening(true);
    const res = await requestPermission();
    setTimeout(() => setOpening(false), 600);
    if (!res?.granted) {
      Alert.alert("Permission required", "Camera access is needed to capture inspection photos.");
    }
  }

  async function handleCapture(): Promise<void> {
    if (!cameraRef.current) return;
    setCapturing(true);
    try {
      const photo = await (cameraRef.current as any).takePictureAsync({ quality: 0.6 });
      updateDraft({ photoUri: photo.uri, photoTime: new Date().toISOString() });
    } catch (e) {
      Alert.alert("Error", "Could not capture photo. Try again.");
    } finally {
      setCapturing(false);
    }
  }

  function handleDelete(): void {
    Alert.alert("Delete photo", "Are you sure you want to delete this photo?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => updateDraft({ photoUri: null, photoTime: null }),
      },
    ]);
  }

  function handleRetake(): void {
    updateDraft({ photoUri: null, photoTime: null });
  }

  if (!permission) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={COLORS.primary} size="large" />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.bgLight }}>
        <Header title="Camera" subtitle="Module 3 · Capture site photo" />
        <View style={styles.permissionWrap}>
          <Ionicons name="camera-outline" size={54} color={COLORS.primary} />
          <Text style={styles.permTitle}>Camera access needed</Text>
          <Text style={styles.permSubtitle}>
            We need permission to use your camera to capture site inspection photos.
          </Text>
          <Pressable style={styles.grantBtn} onPress={handleOpenCamera} disabled={opening}>
            {opening ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.grantBtnText}>Grant Permission</Text>
            )}
          </Pressable>
        </View>
      </View>
    );
  }

  if (draft.photoUri) {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
        <Header title="Photo Preview" subtitle="Module 3 · Review capture" />
        <View style={styles.previewWrap}>
          <Image source={{ uri: draft.photoUri }} style={styles.previewImage} />
          <View style={styles.previewMeta}>
            <Ionicons name="time-outline" size={14} color={COLORS.textLight} />
            <Text style={styles.previewMetaText}>
              Captured at {new Date(draft.photoTime!).toLocaleTimeString()}
            </Text>
          </View>
        </View>
        <View style={styles.previewActions}>
          <Pressable style={[styles.actionBtn, styles.retakeBtn]} onPress={handleRetake}>
            <Ionicons name="refresh" size={18} color={COLORS.primary} />
            <Text style={[styles.actionBtnText, { color: COLORS.primary }]}>Retake</Text>
          </Pressable>
          <Pressable style={[styles.actionBtn, styles.deleteBtn]} onPress={handleDelete}>
            <Ionicons name="trash-outline" size={18} color={COLORS.danger} />
            <Text style={[styles.actionBtnText, { color: COLORS.danger }]}>Delete</Text>
          </Pressable>
          <Pressable style={[styles.actionBtn, styles.doneBtn]} onPress={() => router.back()}>
            <Ionicons name="checkmark" size={18} color="#fff" />
            <Text style={[styles.actionBtnText, { color: "#fff" }]}>Done</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#000" }}>
      <CameraView ref={cameraRef} style={{ flex: 1 }} facing={facing}>
        <View style={styles.overlayTop}>
          <Pressable onPress={() => router.back()} style={styles.overlayIconBtn}>
            <Ionicons name="chevron-back" size={22} color="#fff" />
          </Pressable>
          <Text style={styles.overlayTitle}>Capture Site Photo</Text>
          <Pressable
            onPress={() => setFacing((f) => (f === "back" ? "front" : "back"))}
            style={styles.overlayIconBtn}
          >
            <Ionicons name="camera-reverse-outline" size={22} color="#fff" />
          </Pressable>
        </View>
        <View style={styles.overlayBottom}>
          <Pressable style={styles.captureBtn} onPress={handleCapture} disabled={capturing}>
            {capturing ? (
              <ActivityIndicator color={COLORS.primary} />
            ) : (
              <View style={styles.captureBtnInner} />
            )}
          </Pressable>
        </View>
      </CameraView>
    </View>
  );
};

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.bgLight,
  },
  permissionWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: SPACING.xl,
  },
  permTitle: { fontSize: 17, fontWeight: "700", color: COLORS.text, marginTop: 16, marginBottom: 8 },
  permSubtitle: {
    fontSize: 13,
    color: COLORS.textMuted,
    textAlign: "center",
    lineHeight: 19,
    marginBottom: 24,
  },
  grantBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 28,
    paddingVertical: 13,
    borderRadius: RADIUS.sm,
    minWidth: 180,
    alignItems: "center",
  },
  grantBtnText: { color: "#fff", fontWeight: "700", fontSize: 14 },
  overlayTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 56,
    paddingHorizontal: 20,
  },
  overlayIconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.4)",
    alignItems: "center",
    justifyContent: "center",
  },
  overlayTitle: { color: "#fff", fontSize: 15, fontWeight: "600" },
  overlayBottom: { flex: 1, justifyContent: "flex-end", alignItems: "center", paddingBottom: 40 },
  captureBtn: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: "rgba(255,255,255,0.25)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "#fff",
  },
  captureBtnInner: { width: 58, height: 58, borderRadius: 29, backgroundColor: "#fff" },
  previewWrap: { flex: 1, padding: SPACING.lg },
  previewImage: { flex: 1, borderRadius: RADIUS.md, resizeMode: "cover" },
  previewMeta: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 12 },
  previewMetaText: { color: COLORS.textLight, fontSize: 12 },
  previewActions: { flexDirection: "row", gap: 10, padding: SPACING.lg },
  actionBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 13,
    borderRadius: RADIUS.sm,
  } as ViewStyle,
  retakeBtn: { backgroundColor: COLORS.primarySoft },
  deleteBtn: { backgroundColor: COLORS.dangerSoft },
  doneBtn: { backgroundColor: COLORS.success },
  actionBtnText: { fontWeight: "700", fontSize: 13 },
});

export default CameraScreen;
