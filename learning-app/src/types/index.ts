export type Level = "S" | "Pres" | "TC" | "MTC";
export type KindOfCourse = "IELTS" | "TOEIC" | "4SKILLS" | "VSTEP";
export type LessonStatus = "not-started" | "in-progress" | "completed";

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  duration: number; // minutes
  url?: string;
  description?: string;
  status: LessonStatus;
  order: number;
  thumbnail?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail?: string;
  cover?: string;
  level: Level;
  kindOfCourse: KindOfCourse;
  totalLessons: number;
  lessons: Lesson[];
  progress?: number; // 0-100
  status?: "not-started" | "in-progress" | "completed";
}
