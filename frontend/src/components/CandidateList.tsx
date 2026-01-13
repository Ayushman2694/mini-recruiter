/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import CandidateForm from "./CandidateForm";
import { api } from "../lib/api";

interface Candidates {
  id: number;
  name: string;
  email: string;
  phone: string;
  experienceYears: string;
}
export default function CandidateList() {
  const [candidates, setCandidates] = useState<Candidates[]>([]);
  const [search, setSearch] = useState("");
  async function load() {
    const res = await api.get("/candidate", {
      params: { search },
    });
    console.log(res);
    setCandidates(res.data.data);
  }
  useEffect(() => {
    load();
  }, []);
  return (
    <div>
      <h1>Candidates</h1>
      <input
        type="text"
        placeholder="search name or email"
        onChange={(e) => setSearch(e.target.value)}
      />
      <button onClick={load}> Search</button>
      <div>
        <CandidateForm onAdded={load} />
      </div>
      <ul>
        {candidates.map((c: Candidates) => (
          <li key={c.id}>
            {c.name} - {c.email} - {c.phone} - {c.experienceYears}
          </li>
        ))}
      </ul>
    </div>
  );
}
