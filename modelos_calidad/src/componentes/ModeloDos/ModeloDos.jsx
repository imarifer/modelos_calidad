import './ModeloDos.css';
import ModeloDetalle from '../ModeloDetalle/ModeloDetalle';
import { modelos } from '../../data/modelos';

const ModuloDos = () => {
    return <ModeloDetalle modelo={modelos.modeloDos} />
}

export default ModuloDos;
