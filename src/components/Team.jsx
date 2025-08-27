import React from 'react'
import person from '../img/person.png'
const Team = () => {
  return (
    <>
    <section className="team text-center">
        <div className="container py-5">
            <h1 className="text-white">Equipo</h1>
            <p className="text-white">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eius, deserunt.</p>
            <div className="row">
              
                <div className="col-lg-3">
                    <div className="card">
                        <div className="card-body">
                            <img src={person} className="img-fluid rounded-circle w-50" alt="Person One"/>
                            <h3>Juan Jose</h3>
                            <p>Lorem ipsum dolor sit amet.</p>
                            <div className="d-flex flex-row justify-content-center">
                                <div className="p-4">
                                <a href="http://facebook.com" target="_blank">
                                        <i className="fab fa-facebook"></i>
                                </a>
                                </div>
                                <div className="p-4">
                                        <a href="http://twitter.com" target="_blank">
                                            <i className="fab fa-twitter"></i>
                                        </a>
                                </div>
                                <div className="p-4">
                                        <a href="http://instagram.com" target="_blank">
                                            <i className="fab fa-instagram"></i>
                                        </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3">
                        <div className="card">
                            <div className="card-body">
                                <img src={person} className="img-fluid rounded-circle w-50" alt="Person One"/>
                                <h3>Juan Jose</h3>
                                <p>Lorem ipsum dolor sit amet.</p>
                                <div className="d-flex flex-row justify-content-center">
                                    <div className="p-4">
                                    <a href="http://facebook.com" target="_blank">
                                            <i className="fab fa-facebook"></i>
                                    </a>
                                    </div>
                                    <div className="p-4">
                                            <a href="http://twitter.com" target="_blank">
                                                <i className="fab fa-twitter"></i>
                                            </a>
                                    </div>
                                    <div className="p-4">
                                            <a href="http://instagram.com" target="_blank">
                                                <i className="fab fa-instagram"></i>
                                            </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                </div>
                <div className="col-lg-3">
                        <div className="card">
                            <div className="card-body">
                                <img src={person} className="img-fluid rounded-circle w-50" alt="Person One"/>
                                <h3>Juan Jose</h3>
                                <p>Lorem ipsum dolor sit amet.</p>
                                <div className="d-flex flex-row justify-content-center">
                                    <div className="p-4">
                                    <a href="http://facebook.com" target="_blank">
                                            <i className="fab fa-facebook"></i>
                                    </a>
                                    </div>
                                    <div className="p-4">
                                            <a href="http://twitter.com" target="_blank">
                                                <i className="fab fa-twitter"></i>
                                            </a>
                                    </div>
                                    <div className="p-4">
                                            <a href="http://instagram.com" target="_blank">
                                                <i className="fab fa-instagram"></i>
                                            </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                </div>
                <div className="col-lg-3">
                        <div className="card">
                            <div className="card-body">
                                <img src={person} className="img-fluid rounded-circle w-50" alt="Person One"/>
                                <h3>Juan Jose</h3>
                                <p>Lorem ipsum dolor sit amet.</p>
                                <div className="d-flex flex-row justify-content-center">
                                    <div className="p-4">
                                    <a href="http://facebook.com" target="_blank">
                                            <i className="fab fa-facebook"></i>
                                    </a>
                                    </div>
                                    <div className="p-4">
                                            <a href="http://twitter.com" target="_blank">
                                                <i className="fab fa-twitter"></i>
                                            </a>
                                    </div>
                                    <div className="p-4">
                                            <a href="http://instagram.com" target="_blank">
                                                <i className="fab fa-instagram"></i>
                                            </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                </div>
            </div>
        </div>
    </section>
    </>
  )
}

export default Team