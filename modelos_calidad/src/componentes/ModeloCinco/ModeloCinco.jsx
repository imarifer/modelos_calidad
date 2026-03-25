import './ModeloCinco.css';
import ModeloDetalle from '../ModeloDetalle/ModeloDetalle';
import { modelos } from '../../data/modelos';

const ModeloCinco = () => {
    return <ModeloDetalle modelo={modelos.modeloCinco} />
}

export default ModeloCinco;
