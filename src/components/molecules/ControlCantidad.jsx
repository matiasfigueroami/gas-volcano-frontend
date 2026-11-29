function ControlCantidad({ cantidad, onRestar, onSumar }) {
  return (
    <div className="cantidad-control">
      <button type="button" onClick={onRestar}>−</button>
      <input type="number" value={cantidad} readOnly />
      <button type="button" onClick={onSumar}>+</button>
    </div>
  );
}

export default ControlCantidad;
