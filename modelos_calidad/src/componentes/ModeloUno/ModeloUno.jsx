import './ModeloUno.css';
import ModeloDetalle from '../ModeloDetalle/ModeloDetalle';
import { modelos } from '../../data/modelos';

const ModuloUno = () => {
    return <ModeloDetalle modelo={modelos.modeloUno} />
}

export default ModuloUno;
