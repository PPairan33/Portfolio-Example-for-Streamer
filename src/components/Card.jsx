// src/components/Card.jsx
function Card({ title, children, className = "" }) {
  return (
    <div
      className={`bg-bg-alt p-5 rounded-2xl border border-white/5 shadow-xl ${className}`}
    >
      {title && (
        <h3 className="text-lg font-medium text-text-moon mb-4 pb-2 border-b border-white/10 flex items-center gap-2">
          {title}
        </h3>
      )}
      {children}
    </div>
  );
}

export default Card;
