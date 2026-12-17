import type { FormStatus, HealthForm } from "@/types";

/** The 18 questions of the Gold's Gym "Health History Questionnaire". */
export const HEALTH_QUESTIONS: { n: string; text: string; kind: "medical" | "lifestyle"; femaleOnly?: boolean }[] = [
  { n: "1", text: "Do you have a heart condition?", kind: "medical" },
  { n: "2", text: "Have you experienced stroke?", kind: "medical" },
  { n: "3", text: "Do you suffer from epilepsy?", kind: "medical" },
  { n: "4", text: "Do you have high blood pressure?", kind: "medical" },
  { n: "5", text: "Do you have high cholesterol level?", kind: "medical" },
  { n: "6", text: "Are you diabetic?", kind: "medical" },
  { n: "7", text: "Are you asthmatic?", kind: "medical" },
  { n: "8", text: "Do you have hernia?", kind: "medical" },
  { n: "9", text: "Do you exercise regularly?", kind: "lifestyle" },
  { n: "10", text: "Have you ever been advised not to take exercise?", kind: "medical" },
  { n: "11", text: "Have you ever had pain in your chest after physical exercise?", kind: "medical" },
  { n: "12", text: "Do you ever feel pain in your chest after physical exercise?", kind: "medical" },
  { n: "13", text: "Do you ever feel faint, dizzy or lose consciousness?", kind: "medical" },
  { n: "14", text: "Have you recently had any surgery or a serious illness?", kind: "medical" },
  { n: "15", text: "Are you currently taking any medication?", kind: "medical" },
  { n: "16", text: "Are you pregnant or have you recently given birth?", kind: "medical", femaleOnly: true },
  { n: "17", text: "Do you smoke?", kind: "lifestyle" },
  { n: "18", text: "Do you drink?", kind: "lifestyle" }
];

/** The six clauses of the Informed Consent form (summarised). */
export const CONSENT_POINTS = [
  "I waive and release Gold's Gym Ravet, its employees, officers and directors from all claims connected with my participation. This binds my heirs and executives.",
  "I will exercise at my own risk and indemnify Gold's Gym for any loss, damage, injury or medical calamity occurring while I exercise in the gym facility.",
  "I have read and understood this document, and my questions have been answered to my satisfaction.",
  "I will not withhold any information about my health or condition from the instructor, and will update my health history questionnaire if my health status changes.",
  "I will report any unusual symptom or problem experienced before, during or after exercise, and follow the activity recommended by my counselor. Unsupervised exercise is at my own risk.",
  "I understand that cardiovascular and resistance (weight-bearing) exercise involves the risk of injury or even death."
];

export function ageFromDob(dob: string, now: number): number {
  const d = new Date(dob);
  if (Number.isNaN(d.getTime())) return 0;
  const n = new Date(now);
  let age = n.getFullYear() - d.getFullYear();
  const m = n.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && n.getDate() < d.getDate())) age--;
  return Math.max(age, 0);
}

/** Any YES on a medical question means the form asks for physician clearance. */
export function needsClearance(form: Pick<HealthForm, "answers" | "gender">): boolean {
  return HEALTH_QUESTIONS.some(q => q.kind === "medical" && !(q.femaleOnly && form.gender === "Male") && form.answers[q.n] === true);
}

/** Form text: 15-69 year olds who do not exercise regularly are strongly advised to see a physician. */
export function adviseDoctor(form: Pick<HealthForm, "answers" | "age">): boolean {
  return form.age >= 15 && form.age <= 69 && form.answers["9"] === false;
}

export function formStatus(form?: HealthForm): FormStatus {
  if (!form || !form.consentAccepted) return "Missing";
  if (needsClearance(form) && !form.physicianClearance) return "Clearance pending";
  return "Complete";
}
