import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchCourseById } from "../../services/courseService";
import type { Course } from "../../types";
import { useProgress } from "../../hooks/useProgress";
import ProgressBar from "../../components/ProgressBar";
import LessonItem from "../../components/LessonItem";

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(false);
  const { getLessonStatus, getCourseProgressPercent } = useProgress();
  const nav = useNavigate();

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    (async () => {
      try {
        const c = await fetchCourseById(id);
        setCourse(c);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading || !course) return <div className="p-4">Loading...</div>;

  const progress = getCourseProgressPercent(course.id, course.lessons);

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="rounded overflow-hidden bg-surface dark:bg-gray-800">
        <div className="aspect-video bg-gray-200">
          {course.cover && <img src={course.cover} alt={course.title} className="w-full h-full object-cover" />}
        </div>
        <div className="p-4">
          <h1 className="text-2xl font-bold">{course.title}</h1>
          <div className="text-sm text-gray-600"> {course.kindOfCourse} • Level {course.level}</div>
          <p className="mt-3 text-gray-700 dark:text-gray-300">{course.description}</p>

          <div className="mt-4">
            <div className="flex items-center gap-3">
              <ProgressBar percent={progress} />
              <div className="text-sm">{progress}%</div>
            </div>
          </div>

          <h3 className="mt-6 mb-3 font-semibold">Lessons</h3>
          <div className="space-y-2">
            {course.lessons.map(l => (
              <LessonItem key={l.id} lesson={l} courseId={course.id} status={getLessonStatus(course.id, l.id)} />
            ))}
          </div>

          <div className="mt-4">
            <button onClick={() => nav(-1)} className="px-3 py-2 border rounded">Back</button>
          </div>

        </div>
      </div>
    </div>
  );
}
