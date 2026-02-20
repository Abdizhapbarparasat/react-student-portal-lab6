import { Link, useSearchParams } from "react-router-dom";
import { courses } from "./data"; // Осы файлдың src ішінде екенін тексер 

export default function Courses() {
  const [searchParams, setSearchParams] = useSearchParams();
  const sortOrder = searchParams.get("sort") || "asc";

  const sortedCourses = [...courses].sort((a, b) => {
    return sortOrder === "asc" 
      ? a.title.localeCompare(b.title) // 'title' деп түзетілді [cite: 481]
      : b.title.localeCompare(a.title);
  });

  const toggleSort = () => {
    setSearchParams({ sort: sortOrder === "asc" ? "desc" : "asc" });
  };

  return (
    <div>
      <h2>Курстар тізімі</h2>
      <button onClick={toggleSort}>
        Сұрыптау: {sortOrder === "asc" ? "А-Я" : "Я-А"}
      </button>
      <ul>
        {sortedCourses.map(course => (
          <li key={course.id}>
            {/* Төменде backticks (``) қолданылуы тиіс [cite: 537, 663] */}
            <Link to={`/courses/${course.id}`}>{course.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}