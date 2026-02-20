export interface Course {
  id: number;
  title: string;
  instructor: string;
  description: string;
}

export const courses: Course[] = [
  { id: 1, title: "React Негіздері", instructor: "Асхат", description: "React-ты басынан үйрену." },
  { id: 2, title: "TypeScript", instructor: "Әлия", description: "Типтермен жұмыс." },
  { id: 3, title: "Node.js", instructor: "Берік", description: "Backend негіздері." },
  { id: 4, title: "UI/UX Дизайн", instructor: "Диана", description: "Интерфейс жасау." },
];