import React from 'react'

const Sub = () => {
  return (
      <>
      <section className="bg-dark text-white py-5">
        <div className="container">
            <div className="row">
                <div className="col-md-4">
                    <input type="text" className="form-control form-control-lg"
                    placeholder="Ingrese su Nombre"/>
                </div>
                <div className="col-md-4">
                    <input type="text" className="form-control form-control-lg"
                    placeholder="Ingrese su Email"/>
                </div>
                <div className="col-md-4">
                    <button className="btn btn-primary btn-lg btn-block">
                        Suscribase
                    </button>
                </div>
            </div>
        </div>
    </section>
    </>
  )
}

export default Sub