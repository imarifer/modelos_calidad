import { Routes, Route } from "react-router-dom";
import Home from './componentes/Home/Home';
import ModeloUno from './componentes/ModeloUno/ModeloUno';
import ModeloDos from './componentes/ModeloDos/ModeloDos';
import ModeloTres from './componentes/ModeloTres/ModeloTres';
import ModeloCuatro from './componentes/ModeloCuatro/ModeloCuatro';
import ModeloCinco from './componentes/ModeloCinco/ModeloCinco';

const App = () => {

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/modeloUno" element={<ModeloUno />} />
      <Route path="/modeloDos" element={<ModeloDos />} />
      <Route path="/modeloTres" element={<ModeloTres />} />
      <Route path="/modeloCuatro" element={<ModeloCuatro />} />
      <Route path="/modeloCinco" element={<ModeloCinco />} />
    </Routes>
  )
}

export default App;
