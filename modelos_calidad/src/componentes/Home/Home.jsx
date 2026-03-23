import './Home.css'
import { useNavigate } from "react-router-dom";
import modeloBradrige from '../../assets/calidad-bladrige.png';
import modeloDeming from '../../assets/calidad-deming.png';
import modeloEFQM from '../../assets/calidad-efqm.png';
import modeloBoehm from '../../assets/modelo-boehm.png';
import modeloDromey from '../../assets/modelo-dromey.png';

const Home = () => {
    const setLink = useNavigate();

  return (
    <>
      <div className='container'>
        <div className='containerButtons'>
          <div className='button1' onClick={() => {setLink("/modeloUno")}}>
            <div style={{width: "50%", height: "30%"}}>
              <img src={modeloBoehm} className='imagenE'></img>
            </div>
            <h1 style={{color: "gray", textAlign: "center", fontSize: "25px", fontFamily: "sans-serif"}}>Modelo de calidad Boehm</h1>
          </div>
          <div className='containerButtons2'>
            <div className='button' style={{background: "linear-gradient(to bottom, #19277d 0%, #7688cb 50%, #ffffff 100%)"}} onClick={() => {setLink("/modeloDos")}}>
              <div className='image'>
                <img src={modeloDeming} className='imagenE'></img>
              </div>
              <h1 style={{color: "gray", textAlign: "center", fontSize: "25px", fontFamily: "sans-serif"}}>Modelo de calidad Deming</h1>
            </div>
            <div className='button' style={{background: "linear-gradient(to bottom, #8ca6ba 0%, #d8e5ed 70%, #ffffff 100%)"}} onClick={() => {setLink("/modeloTres")}}>
              <div className='image'>
                <img src={modeloBradrige} className='imagenE'></img>
              </div>
              <h1 style={{color: "gray", textAlign: "center", fontSize: "25px", fontFamily: "sans-serif"}}>Modelo de calidad Bladrige</h1>
            </div>
            <div className='button' style={{background: "linear-gradient(to bottom, #bdacc7 0%, #e1e1e8 50%, #ffffff 100%)"}} onClick={() => {setLink("/modeloCuatro")}}>
              <div className='image'>
                <img src={modeloEFQM} className='imagenE'></img>
              </div>
              <h1 style={{color: "gray", textAlign: "center", fontSize: "25px", fontFamily: "sans-serif"}}>Modelo de calidad EFQM</h1>
            </div>
            <div className='button' style={{background: "linear-gradient(to bottom, #dfb2bc 0%, #f0e1e4 60%, #ffffff 100%)"}} onClick={() => {setLink("/modeloCinco")}}>
              <div className='image'>
                <img src={modeloDromey} className='imagenE'></img>
              </div>
              <h1 style={{color: "gray", textAlign: "center", fontSize: "25px", fontFamily: "sans-serif"}}>Modelo de calidad Dromey</h1>
            </div>
          </div>
        </div>
        <div className='title'>
          <h1 style={{color: "white", textAlign: "center", fontSize: "60px", fontFamily: "sans-serif"}}>MODELOS DE CALIDAD</h1>
        </div>
      </div>
    </>
  )
}

export default Home;