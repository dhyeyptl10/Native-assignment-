import React, { FC } from "react";
import { View, Text, StyleSheet, ScrollView, TextInput, Pressable, Alert, ViewStyle } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Header from "../../components/Header";
import { useSurvey, Survey } from "../../context/SurveyContext";
import { COLORS, SPACING, RADIUS, SHADOW_SM, Priority } from "../../constants/theme";

const PRIORITIES: Priority[] = ["Low", "Medium", "High"];

interface FieldProps {
  label: string;
  error?: string;
  multiline?: boolean;
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
}

interface LinkedChipProps {
  icon: string;
  label: string;
  done: boolean;
  onPress: () => void;
}

const Field: FC<FieldProps> = ({ label, error, multiline, ...props }) => {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        {...props}
        multiline={multiline}
        placeholderTextColor={COLORS.textLight}
        style={[
          styles.input,
          multiline && { height: 90, textAlignVertical: "top" },
          error && styles.inputError,
        ]}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
};

const LinkedChip: FC<LinkedChipProps> = ({ icon, label, done, onPress }) => {
  return (
    <Pressable
      style={[styles.linkedChip, done && styles.linkedChipDone]}
      onPress={onPress}
    >
      <Ionicons
        name={icon as any}
        size={16}
        color={done ? COLORS.success : COLORS.primary}
      />
      <Text
        style={[styles.linkedChipText, done && { color: COLORS.success }]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </Pressable>
  );
};

interface ValidationErrors {
  siteName?: string;
  clientName?: string;
  description?: string;
  date?: string;
}

const NewSurvey: FC = () => {
  const router = useRouter();
  const { draft, updateDraft, resetDraft } = useSurvey();
  const [errors, setErrors] = React.useState<ValidationErrors>({});

  function validate(): boolean {
    const e: ValidationErrors = {};
    if (!draft.siteName?.trim()) e.siteName = "Site name is required";
    if (!draft.clientName?.trim()) e.clientName = "Client name is required";
    if (!draft.description?.trim()) e.description = "Description is required";
    if (!draft.date?.trim()) e.date = "Date is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleContinue(): void {
    if (!validate()) {
      Alert.alert("Missing fields", "Please fill all required fields before continuing.");
      return;
    }
    router.push("/preview?draft=1");
  }

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bgLight }}>
      <Header title="Create Survey" subtitle="Module 2 · Fill site details" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Field
          label="Site Name *"
          value={draft.siteName || ""}
          onChangeText={(t) => updateDraft({ siteName: t })}
          placeholder="e.g. Riverside Warehouse"
          error={errors.siteName}
        />
        <Field
          label="Client Name *"
          value={draft.clientName || ""}
          onChangeText={(t) => updateDraft({ clientName: t })}
          placeholder="e.g. Orbit Logistics"
          error={errors.clientName}
        />
        <Field
          label="Description *"
          value={draft.description || ""}
          onChangeText={(t) => updateDraft({ description: t })}
          placeholder="What is being inspected?"
          error={errors.description}
          multiline
        />

        <Text style={styles.label}>Priority</Text>
        <View style={styles.priorityRow}>
          {PRIORITIES.map((p) => (
            <Pressable
              key={p}
              onPress={() => updateDraft({ priority: p })}
              style={[
                styles.priorityChip,
                draft.priority === p && styles.priorityChipActive,
              ]}
            >
              <Text
                style={[
                  styles.priorityChipText,
                  draft.priority === p && styles.priorityChipTextActive,
                ]}
              >
                {p}
              </Text>
            </Pressable>
          ))}
        </View>

        <Field
          label="Date *"
          value={draft.date || ""}
          onChangeText={(t) => updateDraft({ date: t })}
          placeholder="YYYY-MM-DD"
          error={errors.date}
        />

        <View style={styles.linkedRow}>
          <LinkedChip
            icon="camera-outline"
            label={draft.photoUri ? "Photo added" : "Add photo"}
            done={!!draft.photoUri}
            onPress={() => router.push("/camera")}
          />
          <LinkedChip
            icon="location-outline"
            label={draft.location ? "Location set" : "Add location"}
            done={!!draft.location}
            onPress={() => router.push("/location")}
          />
          <LinkedChip
            icon="person-outline"
            label={draft.contact ? draft.contact.name : "Link contact"}
            done={!!draft.contact}
            onPress={() => router.push("/contacts")}
          />
        </View>

        <Pressable style={styles.submitBtn} onPress={handleContinue}>
          <Text style={styles.submitBtnText}>Continue to Preview</Text>
          <Ionicons name="arrow-forward" size={18} color="#fff" />
        </Pressable>

        <Pressable
          style={styles.resetBtn}
          onPress={() => {
            resetDraft();
            setErrors({});
          }}
        >
          <Text style={styles.resetBtnText}>Reset form</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  content: { padding: SPACING.lg, paddingBottom: SPACING.xl * 2 },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.textMuted,
    marginBottom: 6,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.sm,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: COLORS.text,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  inputError: { borderColor: COLORS.danger },
  errorText: { color: COLORS.danger, fontSize: 12, marginTop: 4 },
  priorityRow: { flexDirection: "row", gap: 10, marginBottom: 16 },
  priorityChip: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  priorityChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  priorityChipText: { fontSize: 13, fontWeight: "600", color: COLORS.textMuted },
  priorityChipTextActive: { color: "#fff" },
  linkedRow: { gap: 10, marginBottom: 24, marginTop: 4 },
  linkedChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: 14,
    paddingVertical: 12,
  } as ViewStyle,
  linkedChipDone: {
    backgroundColor: COLORS.successSoft,
    borderColor: COLORS.success,
  },
  linkedChipText: { fontSize: 14, color: COLORS.primary, fontWeight: "600" },
  submitBtn: {
    flexDirection: "row",
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.sm,
    paddingVertical: 15,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    ...SHADOW_SM,
  } as ViewStyle,
  submitBtnText: { color: "#fff", fontSize: 15, fontWeight: "700" },
  resetBtn: { alignItems: "center", paddingVertical: 14 },
  resetBtnText: { color: COLORS.textMuted, fontSize: 13, fontWeight: "600" },
});

export default NewSurvey;
