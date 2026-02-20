import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// Компоненттерді импорттау
import Layout from './Layout';
import Home from './Home';
import About from './About';
import Courses from './Courses';
import CourseDetail from './CourseDetail'; // Слэш және нүкте бар екенін тексер
import NotFound from './NotFound';

// Мәліметтерді импорттау (Осы жерде қате болса, data.ts файлы src ішінде екенін тексер)
import { courses } from './data';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />, // Ортақ дизайн (Navbar + Footer)
    children: [
      {
        index: true, 
        element: <Home /> // Негізгі бет
      },
      {
        path: "about",
        element: <About /> // Біз туралы беті
      },
      {
        path: "courses",
        element: <Courses /> // Курстар тізімі мен сұрыптау
      },
      {
        path: "courses/:id", // Динамикалық маршрут (Lab 6.2)
        element: <CourseDetail />,
        errorElement: <div>Курс табылмады!</div>,
        loader: async ({ params }) => {
          // Мәліметті ID бойынша іздеу
          const course = courses.find((c) => c.id === Number(params.id));
          if (!course) {
            throw new Error("Табылмады");
          }
          return { course };
        }
      },
      {
        path: "*",
        element: <NotFound /> // 404 беті
      }
    ]
  }
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);