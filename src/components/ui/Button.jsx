export default function Button({
  children,
  type = "button",
  disabled = false,
  onClick,
  describedBy,
  expanded,
  controls,
  buttonRef,
}) {
  return (
    <button
      ref={buttonRef}
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-describedby={describedBy}
      aria-expanded={expanded}
      aria-controls={controls}
      className="rt-primary-button"
    >
      {children}
    </button>
  );
}
