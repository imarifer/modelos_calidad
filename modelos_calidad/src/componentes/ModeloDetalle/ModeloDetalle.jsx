import { useNavigate } from "react-router-dom";
import "./ModeloDetalle.css";

const ModeloDetalle = ({ modelo }) => {
  const navigate = useNavigate();

  return (
    <div className="modeloDetalle" style={{ "--modelo-acento": modelo.acento }}>
      <button className="volverBtn" onClick={() => navigate("/")}>
        Volver
      </button>

      <div className="modeloCard">
        <div className="modeloImagen">
          <img src={modelo.imagen} alt={modelo.nombre} />
        </div>

        <div className="modeloInfo">
          <span className="modeloEtiqueta">Modelo de calidad</span>
          <h1>{modelo.nombre}</h1>
          <p className="modeloSubtitulo">{modelo.subtitulo}</p>
          <p>{modelo.resumen}</p>

          <div className="modeloBloques">
            <div className="modeloBloque">
              <h2>Enfoque</h2>
              <p>{modelo.enfoque}</p>
            </div>

            <div className="modeloBloque">
              <h2>Uso recomendado</h2>
              <p>{modelo.uso}</p>
            </div>
          </div>

          <div className="modeloBloques modeloBloquesListas">
            <div className="modeloBloque">
              <h2>Puntos clave</h2>
              <ul>
                {modelo.puntos.map((punto) => (
                  <li key={punto}>{punto}</li>
                ))}
              </ul>
            </div>

            <div className="modeloBloque">
              <h2>Ventajas</h2>
              <ul>
                {modelo.ventajas.map((ventaja) => (
                  <li key={ventaja}>{ventaja}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModeloDetalle;
