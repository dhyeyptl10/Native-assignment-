import React, { createContext, useContext, useMemo, useState, useCallback, ReactNode } from "react";
import { Priority } from "../constants/theme";

// Type definitions
export interface Location {
  latitude: number;
  longitude: number;
  accuracy: number;
}

export interface Contact {
  name: string;
  number: string;
}

export interface Survey {
  id: string;
  siteName: string;
  clientName: string;
  description: string;
  priority: Priority;
  date: string;
  photoUri: string | null;
  photoTime: string | null;
  location: Location | null;
  contact: Contact | null;
  notes: string;
  createdAt: string;
}

export interface Student {
  name: string;
  course: string;
  enrollment: string;
  college: string;
}

export interface ClipboardEntry {
  text: string;
  time: string;
}

export interface SurveyContextType {
  student: Student;
  surveys: Survey[];
  draft: Partial<Survey>;
  updateDraft: (patch: Partial<Survey>) => void;
  resetDraft: () => void;
  addSurvey: (survey: Omit<Survey, "createdAt">) => void;
  updateSurvey: (id: string, patch: Partial<Survey>) => void;
  deleteSurvey: (id: string) => void;
  todayCount: number;
  clipboardHistory: ClipboardEntry[];
  pushClipboardHistory: (entry: string) => void;
  clearClipboardHistory: () => void;
}

interface SurveyProviderProps {
  children: ReactNode;
}

const SurveyContext = createContext<SurveyContextType | null>(null);

const STUDENT: Student = {
  name: "Dhyey Patel",
  course: "B.Tech CSE - 1st Year",
  enrollment: "CSE24-XXXX",
  college: "Field Survey Inspection Program",
};

const initialSurveys: Survey[] = [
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

export function SurveyProvider({ children }: SurveyProviderProps): JSX.Element {
  const [surveys, setSurveys] = useState<Survey[]>(initialSurveys);
  const [draft, setDraft] = useState<Partial<Survey>>(emptyDraft());
  const [clipboardHistory, setClipboardHistory] = useState<ClipboardEntry[]>([]);

  function emptyDraft(): Partial<Survey> {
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

  const resetDraft = useCallback(() => setDraft(emptyDraft()), []);

  const updateDraft = useCallback((patch: Partial<Survey>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
  }, []);

  const addSurvey = useCallback((survey: Omit<Survey, "createdAt">) => {
    setSurveys((prev) => [{ ...survey, createdAt: new Date().toISOString() }, ...prev]);
  }, []);

  const updateSurvey = useCallback((id: string, patch: Partial<Survey>) => {
    setSurveys((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }, []);

  const deleteSurvey = useCallback((id: string) => {
    setSurveys((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const pushClipboardHistory = useCallback((entry: string) => {
    setClipboardHistory((prev) =>
      [{ text: entry, time: new Date().toISOString() }, ...prev].slice(0, 20)
    );
  }, []);

  const clearClipboardHistory = useCallback(() => setClipboardHistory([]), []);

  const todayCount = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    return surveys.filter((s) => s.date === today).length;
  }, [surveys]);

  const value: SurveyContextType = {
    student: STUDENT,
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

export function useSurvey(): SurveyContextType {
  const ctx = useContext(SurveyContext);
  if (!ctx) throw new Error("useSurvey must be used within SurveyProvider");
  return ctx;
}
