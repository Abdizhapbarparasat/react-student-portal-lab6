import { useParams, useLoaderData } from "react-router-dom";

// Интерфейсті осы жерге тікелей жазамыз (импортта қате болса)
interface Course {
  id: number;
  title: string;
  instructor: string;
  description: string;
}

export default function CourseDetail() {
  const { id } = useParams(); 
  
  // Loader-ден келетін деректі осы интерфейске сүйенетінін көрсетеміз
  const data = useLoaderData() as { course: Course };
  const course = data.course;

  return (
    <div style={{ padding: "20px", marginTop: "20px", fontFamily: "sans-serif" }}>
      <h2 style={{ color: "#2c3e50" }}>{course.title}</h2>
      <p><strong>Оқытушы:</strong> {course.instructor}</p>
      <p><strong>Сипаттамасы:</strong> {course.description}</p>
      
      <div style={{ marginTop: "20px", padding: "10px", backgroundColor: "#f9f9f9" }}>
        <p>Маршруттан алынған ID: <b>{id}</b></p>
      </div>
      
      <button 
        onClick={() => window.history.back()} 
        style={{ marginTop: "20px", cursor: "pointer", padding: "8px 16px" }}
      >
        ← Артқа қайту
      </button>
    </div>
  );
}