import api from "./api";
import type { Course, Lesson } from "../types";

function mapProductToCourse(product: any): Course {
  const lessons: Lesson[] = Array.from({ length: Math.max(3, Math.min(8, Math.floor((product.rating ?? 3) || 3))) })
    .map((_, i) => ({
      id: `${product.id}-l${i + 1}`,
      courseId: String(product.id),
      title: `Lesson ${i + 1} — ${product.title}`,
      duration: 5 + i * 4,
      url: "",
      description: product.description,
      status: "not-started",
      order: i + 1,
      thumbnail: product.thumbnail ?? product.images?.[i] ?? ""
    }));

  return {
    id: String(product.id),
    title: product.title,
    description: product.description,
    thumbnail: product.thumbnail || product.images?.[0] || "",
    cover: product.images?.[0] || product.thumbnail || "",
    level: (["S", "Pres", "TC", "MTC"] as const)[product.id % 4] as any,
    kindOfCourse: (["IELTS", "TOEIC", "4SKILLS", "VSTEP"] as const)[product.id % 4] as any,
    totalLessons: lessons.length,
    lessons,
    progress: 0,
    status: "not-started"
  };
}

export async function fetchCourses(
  page = 1,
  limit = 9
): Promise<{ data: Course[]; total: number; page: number; limit: number }> {
  const skip = (page - 1) * limit;
  const res = await api.get<{ products: any[]; total: number }>(
    `/products?limit=${limit}&skip=${skip}`
  );

  const products = res.data.products;
  const mapped = products.map(mapProductToCourse);
  return { data: mapped, total: res.data.total, page, limit };
}

export async function fetchCourseById(id: string): Promise<Course> {
  const res = await api.get<any>(`/products/${id}`);
  return mapProductToCourse(res.data);
}

