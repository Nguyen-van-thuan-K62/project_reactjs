import { createContext, useContext, useState, ReactNode } from "react";

export type LessonStatus = "locked" | "unlocked" | "completed" | "not-started" | "in-progress";

export interface ProgressContextType {
  progress: number;
  setProgress: (value: number) => void;
  lessonStatus: Record<string, LessonStatus>;
  setLessonStatus: (courseId: string, lessonId: string, status: LessonStatus) => void;
  getLessonStatus: (courseId: string, lessonId: string) => LessonStatus;
  getCourseProgressPercent: (courseId: string, lessons?: any[]) => number;
}

export const ProgressContext = createContext({} as ProgressContextType);

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress must be used within a ProgressProvider");
  }
  return context;
};

export const ProgressProvider = ({ children }: { children: ReactNode }) => {
  const [progress, setProgress] = useState(0);
  const [lessonStatus, setLessonStatusState] = useState<Record<string, LessonStatus>>({});

  const setLessonStatus = (courseId: string, lessonId: string, status: LessonStatus) => {
    const key = `${courseId}-${lessonId}`;
    setLessonStatusState((prev) => ({ ...prev, [key]: status }));
  };

  const getLessonStatus = (courseId: string, lessonId: string): LessonStatus => {
    const key = `${courseId}-${lessonId}`;
    return lessonStatus[key] || "locked";
  };

  const getCourseProgressPercent = (courseId: string, lessons?: any[]): number => {
    const keys = Object.keys(lessonStatus).filter((id) => id.startsWith(`${courseId}-`));
    const completed = keys.filter((id) => lessonStatus[id] === "completed").length;
    const total = lessons?.length || keys.length || 1;
    return Math.round((completed / total) * 100);
  };

  return (
    <ProgressContext.Provider
      value={{
        progress,
        setProgress,
        lessonStatus,
        setLessonStatus,
        getLessonStatus,
        getCourseProgressPercent,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};
