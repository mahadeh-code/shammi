export default function Sky() {
  return (
    <div aria-hidden>
      {Array.from({ length: 30 }, (_, i) => <span key={`s${i}`} className="star" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 65}%`, animationDelay: `${(i % 7) * 0.4}s` }} />)}
      {Array.from({ length: 16 }, (_, i) => <span key={`p${i}`} className="petal" style={{ left: `${(i * 29) % 100}%`, width: 8 + (i % 4) * 3, height: 8 + (i % 4) * 3, opacity: 0.35 + (i % 3) * 0.2, animationDuration: `${9 + (i % 5) * 2}s`, animationDelay: `-${(i * 1.7) % 15}s` }} />)}
    </div>
  );
}
