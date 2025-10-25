import React, { useState } from "react";
import CourseCard from "../../components/CourseCard";
import { useCourses } from "../../hooks/useCourses";
import type { Course } from "../../types";

const LEVELS = ["All", "S", "Pres", "TC", "MTC"];

export default function CoursesList() {
  const [page, setPage] = useState(1);
  const { data: courses, total, loading } = useCourses(page, 9);
  const [q, setQ] = useState("");
  const [levelFilter, setLevelFilter] = useState("All");

  const filtered = (courses || []).filter((c: Course) => {
    const matchQ = c.title.toLowerCase().includes(q.toLowerCase());
    const matchLevel = levelFilter === "All" ? true : c.level === levelFilter;
    return matchQ && matchLevel;
  });

  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex gap-2 w-full sm:w-auto">
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search courses..." className="p-2 border rounded w-full" />
          <select value={levelFilter} onChange={e => setLevelFilter(e.target.value)} className="p-2 border rounded">
            {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
        <div className="text-sm text-gray-600">Page {page}</div>
      </div>

      {loading ? (
        <div>Loading...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-8 text-gray-500">No results</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(c => <CourseCard key={c.id} course={c} />)}
        </div>
      )}

      <div className="mt-6 flex justify-between">
        <button disabled={page === 1} onClick={() => setPage(p => Math.max(1, p - 1))} className="px-4 py-2 border rounded">Prev</button>
        <button disabled={(page * 9) >= (total || 0)} onClick={() => setPage(p => p + 1)} className="px-4 py-2 border rounded">Next</button>
      </div>
    </div>
  );
}
