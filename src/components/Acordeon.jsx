

const Acordeon = () => {
  return (
     <>
  <section className="container text-center py-5">
        <div className="row">
                <div className="accordion" id="accordionExample">
                        <div className="card">
                          <div className="card-header" id="headingOne">
                            <h2 className="mb-0">
                              <button className="btn btn-link" type="button" data-toggle="collapse" data-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                                Pregunta 1
                              </button>
                            </h2>
                          </div>
                      
                          <div id="collapseOne" className="collapse show" aria-labelledby="headingOne" data-parent="#accordionExample">
                            <div className="card-body">
                              Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                              Recusandae sint possimus ab sunt ex itaque placeat minima blanditiis enim aliquam? 
                              Vitae natus iste, tenetur dicta enim voluptate consequuntur nesciunt asperiores similique eligendi ratione, 
                              doloremque eaque blanditiis. Eos tempore eius cupiditate.
                            </div>
                          </div>
                        </div>
                        <div className="card">
                          <div className="card-header" id="headingTwo">
                            <h2 className="mb-0">
                              <button className="btn btn-link collapsed" type="button" data-toggle="collapse" data-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                                Pregunta 2
                              </button>
                            </h2>
                          </div>
                          <div id="collapseTwo" className="collapse" aria-labelledby="headingTwo" data-parent="#accordionExample">
                            <div className="card-body">
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                                Recusandae sint possimus ab sunt ex itaque placeat minima blanditiis enim aliquam? 
                                Vitae natus iste, tenetur dicta enim voluptate consequuntur nesciunt asperiores similique eligendi ratione, 
                                doloremque eaque blanditiis. Eos tempore eius cupiditate.
                            </div>
                          </div>
                        </div>
                        <div className="card">
                          <div className="card-header" id="headingThree">
                            <h2 className="mb-0">
                              <button className="btn btn-link collapsed" type="button" data-toggle="collapse" data-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                                Pregunta 3
                              </button>
                            </h2>
                          </div>
                          <div id="collapseThree" className="collapse" aria-labelledby="headingThree" data-parent="#accordionExample">
                            <div className="card-body">
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                                Recusandae sint possimus ab sunt ex itaque placeat minima blanditiis enim aliquam? 
                                Vitae natus iste, tenetur dicta enim voluptate consequuntur nesciunt asperiores similique eligendi ratione, 
                                doloremque eaque blanditiis. Eos tempore eius cupiditate.
                            </div>
                          </div>
                        </div>
                      </div>
        </div>
    </section>
    </>
  )
}

export default Acordeon