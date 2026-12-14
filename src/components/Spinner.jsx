function Spinner({ label = "Loading..." }) {
  return (
    <div className="spinner-wrapper" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p className="spinner-label">{label}</p>
    </div>
  );
}

export default Spinner;
