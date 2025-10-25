import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchCourseById } from "../../services/courseService";
import { useProgress } from "../../hooks/useProgress";

export default function LessonDetail() {
  const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>();
  const [course, setCourse] = useState<any>(null);
  const [lesson, setLesson] = useState<any>(null);
  const { getLessonStatus, setLessonStatus, getCourseProgressPercent } = useProgress();
  const nav = useNavigate();

  useEffect(() => {
    (async () => {
      if (!courseId) return;
      const c = await fetchCourseById(courseId);
      setCourse(c);
      const l = c.lessons.find((x: any) => x.id === lessonId);
      setLesson(l);
      // Mark as in-progress when opened (bonus behavior)
      if (l) setLessonStatus(courseId, l.id, getLessonStatus(courseId, l.id) === "not-started" ? "in-progress" : getLessonStatus(courseId, l.id));
    })();
  }, [courseId, lessonId]);

  if (!lesson) return <div className="p-4">Loading lesson...</div>;

  const status = getLessonStatus(courseId!, lesson.id);

  const toggleCompleted = () => {
    const newStatus = status === "completed" ? "not-started" : "completed";
    setLessonStatus(courseId!, lesson.id, newStatus);
  };

  const progress = getCourseProgressPercent(courseId!, course.lessons);

  return (
    <div className="max-w-3xl mx-auto p-4">
      <button onClick={() => nav(-1)} className="text-sm text-gray-600 mb-3">← Back</button>
      <h2 className="text-2xl font-semibold">{lesson.title}</h2>
      <div className="text-sm text-gray-500">Order {lesson.order} • {lesson.duration} mins</div>

      <div className="mt-4 p-4 bg-surface dark:bg-gray-800 rounded">
        <p className="text-gray-700 dark:text-gray-300">{lesson.description || "No description available."}</p>
      </div>

      <div className="mt-4 flex gap-3">
        <button onClick={toggleCompleted} className="px-4 py-2 rounded border">
          {status === "completed" ? "Mark as not completed" : "Mark as Completed"}
        </button>
        <button onClick={() => nav(`/courses/${courseId}`)} className="px-4 py-2 rounded border">Back to Course</button>
      </div>

      <div className="mt-4">
        <div className="text-sm text-gray-500">Course progress: {progress}%</div>
        <div className="w-full bg-gray-200 h-3 rounded mt-1">
          <div style={{ width: `${progress}%` }} className="h-full bg-primary transition-all"></div>
        </div>
      </div>
    </div>
  );
}
