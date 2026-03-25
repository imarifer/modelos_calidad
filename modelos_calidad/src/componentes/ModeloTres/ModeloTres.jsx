import './ModeloTres.css';
import ModeloDetalle from '../ModeloDetalle/ModeloDetalle';
import { modelos } from '../../data/modelos';

const ModuloTres = () => {
    return <ModeloDetalle modelo={modelos.modeloTres} />
}

export default ModuloTres;
