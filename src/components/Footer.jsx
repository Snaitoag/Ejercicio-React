import React from "react";
import smile from "../img/smile.png";

const Footer = () => {
  return (
    <>
      <section className="bg-light py-5">
        <div className="container">
          <div className="row">
            {/* Formulario */}
            <div className="col-lg-9">
              <h3>Contáctenos</h3>
              <p>Lorem ipsum dolor sit amet.</p>
              <form>
                <div className="input-group mb-3">
                  <div className="input-group-prepend">
                    <span className="input-group-text">
                      <i className="fas fa-user"></i>
                    </span>
                  </div>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Nombre"
                  />
                </div>

                <div className="input-group mb-3">
                  <div className="input-group-prepend">
                    <span className="input-group-text">
                      <i className="fas fa-envelope"></i>
                    </span>
                  </div>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Email"
                  />
                </div>

                <div className="input-group mb-3">
                  <div className="input-group-prepend">
                    <span className="input-group-text">
                      <i className="fas fa-pencil-alt"></i>
                    </span>
                  </div>
                  <textarea
                    cols="30"
                    rows="5"
                    placeholder="Escribe tu mensaje"
                    className="form-control"
                  ></textarea>
                </div>

                <button className="btn btn-primary btn-lg btn-block">
                  Envía tu Mensaje
                </button>
              </form>
            </div>

            {/* Imagen */}
            <div className="col-lg-3 align-self-center">
              <img src={smile} alt="Gracias" style={{ width: "100%" }} />
            </div>
          </div>
        </div>
      </section>

      {/* Pie de página */}
      <footer className="bg-dark">
        <div className="container p-3 text-white text-center">
          <p>Copyright &copy; 2019</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
