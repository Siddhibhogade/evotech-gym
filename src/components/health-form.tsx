"use client";
import { useState } from "react";
import { useGymStore } from "@/store/gym-store";
import { ageFromDob, adviseDoctor, CONSENT_POINTS, formStatus, HEALTH_QUESTIONS, needsClearance } from "@/lib/health-forms";
import type { FormStatus, HealthForm, Member } from "@/types";

export function FormStatusBadge({ status }: { status: FormStatus }) {
  const cls = status === "Complete" ? "bg-emerald-100 text-emerald-700" : status === "Clearance pending" ? "bg-rose-100 text-rose-700" : "bg-amber-100 text-amber-800";
  return <span className={`badge ${cls}`}>{status === "Complete" ? "Forms complete" : status === "Missing" ? "Forms missing" : "Clearance pending"}</span>;
}

/**
 * Health History Questionnaire + Informed Consent (from the Gold's Gym paper forms),
 * captured digitally for one member. Saves into the shared store keyed by member ID.
 */
export function HealthFormCard({ member, onSaved }: { member: Member; onSaved?: (status: FormStatus) => void }) {
  const existing = useGymStore(s => s.healthForms[member.id]);
  const now = useGymStore(s => s.demoNow);
  const save = useGymStore(s => s.saveHealthForm);
  const today = new Date(now).toISOString().slice(0, 10);

  const [gender, setGender] = useState<HealthForm["gender"] | "">(existing?.gender ?? "");
  const [dob, setDob] = useState(existing?.dob ?? "");
  const [answers, setAnswers] = useState<Record<string, boolean>>(existing?.answers ?? {});
  const [clearance, setClearance] = useState(existing?.physicianClearance ?? false);
  const [agreed, setAgreed] = useState(existing?.consentAccepted ?? false);
  const [signName, setSignName] = useState(existing?.consentName ?? "");
  const [signDate, setSignDate] = useState(existing?.consentDate ?? today);
  const [showConsent, setShowConsent] = useState(false);
  const [error, setError] = useState("");

  const age = dob ? ageFromDob(dob, now) : 0;
  const visible = HEALTH_QUESTIONS.filter(q => !(q.femaleOnly && gender === "Male"));
  const draft = { answers, gender: (gender || "Other") as HealthForm["gender"], age };
  const flagged = needsClearance(draft);
  const advise = dob !== "" && adviseDoctor(draft);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!gender || !dob) return setError("Please select gender and date of birth.");
    if (visible.some(q => answers[q.n] === undefined)) return setError("Please answer every YES / NO question.");
    if (!agreed) return setError("The member must accept the informed consent to continue.");
    if (!signName.trim() || !signDate) return setError("Please enter the member's name and date as the signature.");
    const cleaned: Record<string, boolean> = {};
    visible.forEach(q => { cleaned[q.n] = answers[q.n]; });
    const form = { memberId: member.id, gender: gender as HealthForm["gender"], dob, age, answers: cleaned, physicianClearance: flagged ? clearance : false, consentAccepted: true, consentName: signName.trim(), consentDate: signDate };
    save(form);
    onSaved?.(formStatus({ ...form, submittedAt: "" }));
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-bold text-navy">Health history &amp; consent</h3>
          <p className="text-xs text-slate-500">Complete before any exercise programme. Member: {member.name} · Membership no. {member.id} · {member.phone}</p>
        </div>
        <FormStatusBadge status={formStatus(existing)} />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="label">Gender</label>
          <select className="field" value={gender} onChange={e => setGender(e.target.value as HealthForm["gender"])}>
            <option value="">Select</option><option>Male</option><option>Female</option><option>Other</option>
          </select>
        </div>
        <div>
          <label className="label">Date of birth</label>
          <input className="field" type="date" max={today} value={dob} onChange={e => setDob(e.target.value)} />
        </div>
        <div>
          <label className="label">Age</label>
          <input className="field" readOnly value={dob ? `${age} years` : ""} placeholder="Auto from DOB" />
        </div>
      </div>

      <p className="mb-2 mt-5 text-sm font-semibold text-slate-700">Please check YES or NO</p>
      <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
        {visible.map(q => (
          <div key={q.n} className="flex items-center justify-between gap-3 px-3 py-2">
            <p className="text-sm text-slate-700">{q.n}) {q.text}</p>
            <div className="flex shrink-0 gap-4 text-sm">
              {[true, false].map(v => (
                <label key={String(v)} className="flex items-center gap-1.5">
                  <input type="radio" name={`${member.id}-q${q.n}`} checked={answers[q.n] === v} onChange={() => setAnswers(a => ({ ...a, [q.n]: v }))} />
                  {v ? "Yes" : "No"}
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      {flagged && (
        <div className="mt-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-900">
          <p>You ticked YES to a health question, so the member is advised to take their physician&apos;s clearance before starting an exercise programme.</p>
          <label className="mt-2 flex items-center gap-2 font-medium">
            <input type="checkbox" checked={clearance} onChange={e => setClearance(e.target.checked)} />
            Physician clearance has been received
          </label>
        </div>
      )}
      {!flagged && advise && (
        <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">Members aged 15–69 who do not exercise regularly are strongly advised to consult their general physician.</p>
      )}

      <div className="mt-5 rounded-xl border border-slate-200 p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-semibold text-slate-700">Informed consent</p>
          <button type="button" className="text-xs font-semibold text-amber-700 underline" onClick={() => setShowConsent(v => !v)}>{showConsent ? "Hide terms" : "Read terms"}</button>
        </div>
        {showConsent && (
          <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-xs text-slate-600">
            {CONSENT_POINTS.map(p => <li key={p}>{p}</li>)}
          </ol>
        )}
        <label className="mt-3 flex items-start gap-2 text-sm text-slate-700">
          <input className="mt-1" type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} />
          I desire to engage voluntarily in the exercise programme at Gold&apos;s Gym Ravet and agree to the informed consent above.
        </label>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <div><label className="label">Name (as signature)</label><input className="field" value={signName} onChange={e => setSignName(e.target.value)} placeholder={member.name} /></div>
          <div><label className="label">Date</label><input className="field" type="date" value={signDate} onChange={e => setSignDate(e.target.value)} /></div>
        </div>
      </div>

      {error && <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">{error}</p>}
      <button className="btn-gold mt-5" type="submit">{existing ? "Update forms" : "Save forms"}</button>
    </form>
  );
}
