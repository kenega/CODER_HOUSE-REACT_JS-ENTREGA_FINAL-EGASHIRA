function Loader({ text = 'Cargando...' }) {
  return (
    <div className="loader-wrapper">
      <div className="loader" />
      <p>{text}</p>
    </div>
  );
}

export default Loader;
