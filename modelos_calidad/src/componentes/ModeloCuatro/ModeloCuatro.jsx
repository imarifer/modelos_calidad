import './ModeloCuatro.css';
import ModeloDetalle from '../ModeloDetalle/ModeloDetalle';
import { modelos } from '../../data/modelos';

const ModeloCuatro = () => {
    return <ModeloDetalle modelo={modelos.modeloCuatro} />
}

export default ModeloCuatro;
