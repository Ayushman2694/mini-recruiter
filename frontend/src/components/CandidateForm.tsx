/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { api } from "../lib/api";

export default function CandidateForm({ onAdded }: any) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    experienceYears: "",
  });

  async function submit() {
    await api.post("/candidate", form);
    onAdded();
  }
  return (
    <>
      <input
        type="text"
        placeholder="Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        type="text"
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        type="text"
        placeholder="Phone"
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />
      <input
        type="text"
        placeholder="Experience in Years"
        onChange={(e) => setForm({ ...form, experienceYears: e.target.value })}
      />
      <button onClick={submit}> Add</button>
    </>
  );
}
