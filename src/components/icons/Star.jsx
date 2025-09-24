export default function Star({ className = "h-4 w-4" }) {
  return (
    <svg 
      className={className}
      viewBox="0 0 16 16" 
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M8 0l2.4 4.9L16 5.7l-4 3.9.9 5.4L8 12.4 3.1 15l.9-5.4L0 5.7l5.6-.8L8 0z" />
    </svg>
  );
}