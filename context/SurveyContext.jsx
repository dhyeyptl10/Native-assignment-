import React, { createContext, useContext, useMemo, useState, useCallback } from "react";

const SurveyContext = createContext(null);

const STUDENT = {
  name: "Dhyey Patel",
  course: "B.Tech CSE - 1st Year",
  enrollment: "CSE24-XXXX",
  college: "Field Survey Inspection Program",
  avatarUrl: "https://res.cloudinary.com/dbtgwqa5a/image/upload/v1784693877/IMG_3656.JPG_umal7e.jpg",
};

const initialSurveys = [
  {
    id: "SVY-1001",
    siteName: "Riverside Warehouse",
    clientName: "Orbit Logistics",
    description: "Structural inspection of storage racks and roof trusses.",
    priority: "High",
    date: "2026-07-10",
    photoUri: null,
    photoTime: null,
    location: { latitude: 23.0225, longitude: 72.5714, accuracy: 12 },
    contact: { name: "Ravi Shah", number: "+91 98765 43210" },
    notes: "Follow up needed on north wall cracks.",
    createdAt: "2026-07-10T09:30:00Z",
  },
  {
    id: "SVY-1002",
    siteName: "Greenfield Substation",
    clientName: "PowerGrid Co.",
    description: "Routine electrical safety audit.",
    priority: "Medium",
    date: "2026-07-14",
    photoUri: null,
    photoTime: null,
    location: { latitude: 23.033, longitude: 72.585, accuracy: 8 },
    contact: { name: "Meena Joshi", number: "+91 91234 56789" },
    notes: "",
    createdAt: "2026-07-14T11:00:00Z",
  },
];

function emptyDraft() {
  return {
    id: `SVY-${Math.floor(1000 + Math.random() * 9000)}`,
    siteName: "",
    clientName: "",
    description: "",
    priority: "Medium",
    date: new Date().toISOString().slice(0, 10),
    photoUri: null,
    photoTime: null,
    location: null,
    contact: null,
    notes: "",
  };
}

export function SurveyProvider({ children }) {
  const [student, setStudent] = useState(STUDENT);
  const [surveys, setSurveys] = useState(initialSurveys);
  const [draft, setDraft] = useState(emptyDraft());
  const [clipboardHistory, setClipboardHistory] = useState([]);

  const resetDraft = useCallback(() => setDraft(emptyDraft()), []);
  const updateDraft = useCallback((patch) => setDraft((prev) => ({ ...prev, ...patch })), []);
  const addSurvey = useCallback((survey) => setSurveys((prev) => [{ ...survey, createdAt: new Date().toISOString() }, ...prev]), []);
  const updateSurvey = useCallback((id, patch) => setSurveys((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s))), []);
  const deleteSurvey = useCallback((id) => setSurveys((prev) => prev.filter((s) => s.id !== id)), []);
  const pushClipboardHistory = useCallback((entry) => setClipboardHistory((prev) => [{ text: entry, time: new Date().toISOString() }, ...prev].slice(0, 20)), []);
  const clearClipboardHistory = useCallback(() => setClipboardHistory([]), []);
  const updateAvatarUrl = useCallback((url) => setStudent((prev) => ({ ...prev, avatarUrl: url })), []);

  const todayCount = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    return surveys.filter((s) => s.date === today).length;
  }, [surveys]);

  const value = {
    student,
    updateAvatarUrl,
    surveys,
    draft,
    updateDraft,
    resetDraft,
    addSurvey,
    updateSurvey,
    deleteSurvey,
    todayCount,
    clipboardHistory,
    pushClipboardHistory,
    clearClipboardHistory,
  };

  return <SurveyContext.Provider value={value}>{children}</SurveyContext.Provider>;
}

export function useSurvey() {
  const ctx = useContext(SurveyContext);
  if (!ctx) throw new Error("useSurvey must be used within SurveyProvider");
  return ctx;
}
