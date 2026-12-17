"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Branch, Campaign, Feedback, HealthForm, Member, MessageJob, PTSession, Role, Trainer } from "@/types";

const branches: Branch[] = [
  { id: "golds-ravet", name: "Gold's Gym Ravet", brand: "Gold's Gym", accent: "#D4AF37" },
  { id: "golds-two", name: "Gold's Gym Branch 2 (placeholder)", brand: "Gold's Gym", accent: "#D4AF37" },
  { id: "golds-three", name: "Gold's Gym Branch 3 (placeholder)", brand: "Gold's Gym", accent: "#D4AF37" },
  { id: "nitro", name: "Nitro Gym (placeholder)", brand: "Nitro Gym", accent: "#ef4444" }
];
const initialMembers: Member[] = [
  { id: "M-1001", name: "Rahul Sharma", phone: "9876543210", branchId: "golds-ravet", optedIn: true },
  { id: "M-1002", name: "Priya Patil", phone: "9876501234", branchId: "golds-ravet", optedIn: true },
  { id: "M-1003", name: "Aman Verma", phone: "9876512345", branchId: "golds-two", optedIn: false },
  { id: "M-1004", name: "Neha Joshi", phone: "9876523456", branchId: "nitro", optedIn: true }
];
const trainers: Trainer[] = [
  { id: "T-01", name: "Amit", branchId: "golds-ravet" },
  { id: "T-02", name: "Sneha", branchId: "golds-ravet" },
  { id: "T-03", name: "Rohit", branchId: "golds-two" },
  { id: "T-04", name: "Karan", branchId: "nitro" }
];

type GymState = {
  branches: Branch[]; members: Member[]; trainers: Trainer[]; sessions: PTSession[];
  feedback: Feedback[]; messages: MessageJob[]; campaigns: Campaign[];
  healthForms: Record<string, HealthForm>;
  role: Role; selectedBranch: string; demoNow: number;
  setRole: (role: Role) => void; setBranch: (id: string) => void;
  addSession: (session: Omit<PTSession, "id" | "status">) => string;
  updateSession: (id: string, changes: Partial<PTSession>) => void;
  addFeedback: (feedback: Omit<Feedback, "id" | "createdAt">) => void;
  addMessage: (message: Omit<MessageJob, "id">) => void;
  updateMessage: (id: string, status: MessageJob["status"]) => void;
  advanceClock: (ms: number) => void; addCampaign: (campaign: Omit<Campaign, "id" | "status">) => void;
  saveHealthForm: (form: Omit<HealthForm, "submittedAt">) => void;
  reset: () => void;
};

const initialSessions: PTSession[] = [
  { id: "PT-2001", memberId: "M-1001", trainerId: "T-01", branchId: "golds-ravet", date: "2026-12-20", time: "10:00", number: 1, status: "Scheduled" },
  { id: "PT-2002", memberId: "M-1002", trainerId: "T-02", branchId: "golds-ravet", date: "2026-12-19", time: "11:00", number: 1, status: "Completed" }
];

const initialHealthForms: Record<string, HealthForm> = {
  "M-1001": {
    memberId: "M-1001", gender: "Male", dob: "1995-04-12", age: 31,
    answers: { "1": false, "2": false, "3": false, "4": false, "5": false, "6": false, "7": false, "8": false, "9": true, "10": false, "11": false, "12": false, "13": false, "14": false, "15": false, "17": false, "18": false },
    physicianClearance: false, consentAccepted: true, consentName: "Rahul Sharma", consentDate: "2026-12-15", submittedAt: "15/12/2026, 6:30:00 pm"
  }
};

export const useGymStore = create<GymState>()(persist((set, get) => ({
  branches, members: initialMembers, trainers, sessions: initialSessions, feedback: [],
  messages: [], campaigns: [], healthForms: initialHealthForms, role: "Owner", selectedBranch: "golds-ravet", demoNow: new Date("2026-12-16T09:00:00+05:30").getTime(),
  setRole: role => set({ role }),
  setBranch: selectedBranch => set({ selectedBranch }),
  addSession: session => {
    const id = `PT-${Date.now()}`;
    set(state => ({ sessions: [...state.sessions, { ...session, id, status: "Scheduled" }],
      messages: [...state.messages,
        { id: `MSG-${Date.now()}-M`, recipient: get().members.find(m => m.id === session.memberId)?.name ?? "Member", branchId: session.branchId, template: "PT confirmation — member", dueAt: get().demoNow, status: "Sent (Simulated)" },
        { id: `MSG-${Date.now()}-T`, recipient: get().trainers.find(t => t.id === session.trainerId)?.name ?? "Trainer", branchId: session.branchId, template: "PT confirmation — trainer", dueAt: get().demoNow, status: "Sent (Simulated)" }
      ] }));
    return id;
  },
  updateSession: (id, changes) => set(state => {
    const sessions = state.sessions.map(s => s.id === id ? { ...s, ...changes } : s);
    const updated = sessions.find(s => s.id === id);
    let messages = state.messages;
    if (updated?.status === "Completed") {
      const completed = sessions.filter(s => s.memberId === updated.memberId && s.status === "Completed").length;
      const existing = messages.some(m => m.template === `PT feedback request — ${updated.memberId}` && m.status !== "Failed");
      if (completed >= 3 && !existing) messages = [...messages, { id: `MSG-FB-${updated.memberId}`, recipient: state.members.find(m => m.id === updated.memberId)?.name ?? "Member", branchId: updated.branchId, template: `PT feedback request — ${updated.memberId}`, dueAt: state.demoNow, status: "Pending" }];
    }
    return { sessions, messages };
  }),
  addFeedback: feedback => set(state => ({ feedback: [...state.feedback, { ...feedback, id: `FB-${Date.now()}`, createdAt: new Date(get().demoNow).toLocaleString("en-IN") }] })),
  addMessage: message => set(state => ({ messages: [...state.messages, { ...message, id: `MSG-${Date.now()}` }] })),
  updateMessage: (id, status) => set(state => ({ messages: state.messages.map(m => m.id === id ? { ...m, status } : m) })),
  advanceClock: ms => set(state => {
    const demoNow = state.demoNow + ms;
    const messages = state.messages.map(m => m.status === "Pending" && m.dueAt <= demoNow ? { ...m, status: "Sent (Simulated)" as const } : m);
    return { demoNow, messages };
  }),
  addCampaign: campaign => set(state => ({ campaigns: [...state.campaigns, { ...campaign, id: `CMP-${Date.now()}`, status: "Scheduled (Simulated)" }] })),
  saveHealthForm: form => set(state => ({ healthForms: { ...state.healthForms, [form.memberId]: { ...form, submittedAt: new Date(state.demoNow).toLocaleString("en-IN") } } })),
  reset: () => set({ members: initialMembers, sessions: initialSessions, feedback: [], messages: [], campaigns: [], healthForms: initialHealthForms, role: "Owner", selectedBranch: "golds-ravet", demoNow: new Date("2026-12-16T09:00:00+05:30").getTime() })
}), { name: "golds-gym-demo", storage: createJSONStorage(() => localStorage) }));
