import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Студенттер порталына қош келдіңіз!</h1>
      <p>Бұл жерден сіз қолжетімді курстарды көре аласыз және олар туралы ақпарат ала аласыз.</p>
      <div style={{ marginTop: '20px' }}>
        <Link to="/courses" style={{ marginRight: '15px' }}>Курстарды қарау</Link>
        <Link to="/about">Біз туралы көбірек білу</Link>
      </div>
    </div>
  );
}