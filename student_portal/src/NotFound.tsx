import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Бұл бет табылмады</h1>
      <p>Сіз іздейтін бет табылмады. Курстар тізіміне қайта оралу үшін төмендегі батырмаға басыңыз:</p>
      <Link to="/courses">Курстар</Link>
    </div>
  );
}