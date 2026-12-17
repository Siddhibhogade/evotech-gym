export type Role = "Owner" | "Branch Manager" | "Trainer";
export type Branch = { id: string; name: string; brand: "Gold's Gym" | "Nitro Gym"; accent: string };
export type Member = { id: string; name: string; phone: string; branchId: string; optedIn: boolean };
export type Trainer = { id: string; name: string; branchId: string };
export type PTSession = { id: string; memberId: string; trainerId: string; branchId: string; date: string; time: string; number: number; status: "Scheduled" | "Completed" | "Cancelled" };
export type Feedback = { id: string; memberId: string; rating: number; satisfaction: string; comments: string; createdAt: string };
export type MessageJob = { id: string; recipient: string; branchId: string; template: string; dueAt: number; status: "Pending" | "Sent (Simulated)" | "Failed" | "Paused" };
export type Campaign = { id: string; name: string; branchId: string; audience: number; status: string; message: string };
export type HealthForm = {
  memberId: string;
  gender: "Male" | "Female" | "Other";
  dob: string;
  age: number;
  /** keyed by question number "1".."18"; true = Yes */
  answers: Record<string, boolean>;
  physicianClearance: boolean;
  consentAccepted: boolean;
  consentName: string;
  consentDate: string;
  submittedAt: string;
};
export type FormStatus = "Complete" | "Clearance pending" | "Missing";
