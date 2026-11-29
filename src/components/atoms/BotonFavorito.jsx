function BotonFavorito({ activo, onClick }) {
  return (
    <button type="button" className="btn-favorito" onClick={onClick}>
      {activo ? '♥' : '♡'}
    </button>
  );
}

export default BotonFavorito;
