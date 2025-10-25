import React from "react";
import { Link } from "react-router-dom";
import type { Course } from "../types";
import { truncate } from "../utils/truncate";

export default function CourseCard({ course }: { course: Course }) {
  return (
    <Link to={`/courses/${course.id}`} className="block bg-surface dark:bg-gray-800 rounded-lg shadow-card overflow-hidden hover:shadow-lg transition">
      <div className="aspect-video bg-gray-200">
        {course.thumbnail ? <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" /> : null}
      </div>
      <div className="course-list-item p-3">
        <h3 className="font-semibold">{course.title}</h3>
        <div className="text-xs text-gray-500">{course.kindOfCourse} • Level {course.level}</div>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">{truncate(course.description, 110)}</p>
        <div className="mt-3 flex items-center justify-between">
          <div className="text-sm text-gray-600 dark:text-gray-300">{course.totalLessons} lessons</div>
          <div className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded">{course.status ?? "not-started"}</div>
        </div>
      </div>
    </Link>
  );
}
