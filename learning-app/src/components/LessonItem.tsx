import React from "react";
import { Link } from "react-router-dom";
import type { Lesson } from "../types";

export default function LessonItem({ lesson, courseId, status }: { lesson: Lesson; courseId: string; status?: string }) {
  return (
    <div className="p-3 border rounded flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gray-100 flex items-center justify-center rounded text-sm">{lesson.order}</div>
        <div>
          <div className="font-medium">{lesson.title}</div>
          <div className="text-xs text-gray-500">{lesson.duration} mins • {status ?? "not-started"}</div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Link to={`/courses/${courseId}/lessons/${lesson.id}`} className="px-3 py-2 border rounded text-sm">Open</Link>
      </div>
    </div>
  );
}
