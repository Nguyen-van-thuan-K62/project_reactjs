import { useEffect, useState } from "react";
import { fetchCourses, fetchCourseById } from "../services/courseService";
import type { Course } from "../types";

export function useCourses(page = 1, limit = 9) {
  const [data, setData] = useState<Course[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    (async () => {
      try {
        const res = await fetchCourses(page, limit);
        if (!mounted) return;
        setData(res.data);
        setTotal(res.total);
      } catch (e) {
        console.error(e);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [page, limit]);

  return { data, total, loading };
}

export async function getCourse(id: string) {
  return fetchCourseById(id);
}
