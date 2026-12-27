export default function Button({ children, type = "primary", ...props }) {
  return (
    <button className={`btn ${type}`} {...props}>
      {children}
    </button>
  );
}
