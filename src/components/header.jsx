
import ss3 from '../img/ss3.jpg'
const Header = () => {
  return (
      <header className="main-header"> 
        <div className="background-overlay text-white py-5"> 
            <div className="container">
                <div className="row"> 
                    <div className="col-md-6 text-center justify-content-center align-self-center">
                        <h1>Esto es un titulo</h1>
                        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Esse modi omnis, autem quisquam, nulla labore perspiciatis ea temporibus atque est officiis suscipit harum dolores optio quas impedit odio mollitia ullam.</p>
                        <a href="#" className="btn btn-outline-secondary btn-lg text-white">
                            Leer Mas
                        </a>
                    </div>
                    <div className="col-md-6">
                        <img src={ss3} alt=" Imagen del Producto" 
                        className="img-fluid d-none d-sm-block style=width:100%"/>
                    </div>
                </div>
            </div>
        </div>
    </header>
  )
}

export default Header