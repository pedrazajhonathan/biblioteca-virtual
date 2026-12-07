import { Nav } from "../nav/nav"
import './home.css'
import { useContext } from "react"
import { Contextprovider } from "../context/contextProvider"

export const Home = () => {

    const {titulo, autor, categoria, lanzamiento, titulo_info, autor_info, categoria_info, lanzamiento_info, books, add_book, cliente, pres_titulo, devolucion, cliente_info, pres_titulo_info, devolucion_info, add_pres, prestamos, ti_error, lanza_error, cate_error, autor_error, pre_error, cliente_error} = useContext(Contextprovider)

  return (
    <div className='interfaz'>
        <Nav></Nav>
        <div className="container">
            <div className="son_one">
                <form className="form_libro">
                    <h1>añadir nuevo libro</h1>
                    <div className="entrada">
                        <input type="text" name="titulo" placeholder="" id="titulo" value={titulo} onChange={titulo_info}/>
                        <label htmlFor="titulo">titulo</label>
                        <p>{ti_error}</p>
                    </div>
                    <div className="entrada">
                        <input type="text" name="autor" placeholder="" id="autor" value={autor}  onChange={autor_info}/>
                        <label htmlFor="autor">autor</label>
                        <p>{autor_error}</p>
                    </div>
                    <div className="entrada">
                        <input list="cate_lista" type="text" name="categoria" placeholder="" id="categoria" value={categoria} onChange={categoria_info}/>
                        <label htmlFor="categoria">categoria</label>
                        <p>{cate_error}</p>
                    </div>
                    <datalist id="cate_lista">
                        <option value="Terror">Terror</option>
                        <option value="Comedia">Comedia</option>
                        <option value="Románce">Románce</option>
                        <option value="Animada">Animada</option>
                        <option value="Nostálgica">Nostálgica</option>
                        <option value="Acción">Acción</option>
                        <option value="Drama">Drama</option>
                        <option value="Aventura">Aventura</option>
                    </datalist>
                    <div className="entrada">
                        <input type="date" name="lanzamiento" placeholder="" id="lanzamiento" value={lanzamiento} onChange={lanzamiento_info}/>
                        <p>{lanza_error}</p>
                    </div>
                    <button onClick={() => add_book()} type="button" >guardar libro</button>
                </form>
                <form className="form_prestamo">
                    <h1>registrar préstamo</h1>
                    <div className="entrada">
                        <input type="text" name="nombre_cliente" placeholder="" id="nombre_cliente" value={cliente} onChange={cliente_info}/>
                        <label  htmlFor="nombre_cliente">cliente</label>
                        <p>{cliente_error}</p>
                    </div>
                    <div className="entrada">
                        <input list="lista" type="text" name="titulo_libro" placeholder="" id="titulo_libro" value={pres_titulo} onChange={pres_titulo_info}/>
                        <label  htmlFor="titulo_libro">titulo</label>
                        <p>{pre_error}</p>
                    </div>
                        <datalist id="lista">
                            {books?.map(item => {
                                return(
                                    <option key={item.id} value={item.titulo}>{item.titulo}</option>
                                )
                            })}
                        </datalist>
                    <div className="hola">
                       
                        <div className="hijo1">
                            <label htmlFor="fecha_devolucion">fecha de devolucion</label>
                            <input type="date" name="fecha_devolucion" id="fecha_devolucion" value={devolucion} onChange={devolucion_info}/>
                        </div>
                    </div>
                    <button onClick={() => add_pres()} type="button">crear préstamo</button>
                </form>
            </div>
            <div className="son_two">
                <div className="tabla_one">
                    <h1>catalogo de libros</h1>
                    <table>
                        <thead>
                            <tr>
                                <th>id</th>
                                <th>titulo</th>
                                <th>estado</th>
                            </tr>
                        </thead>
                        <tbody>
                            {books?.map(book => {
                                return(
                                    <tr key={book.id}>
                                        <td>{book.id}</td>
                                        <td>{book.titulo}</td>
                                        <td className={book.estado ? "disponible" : "agotado"}>{book.estado ? "disponible" : "agotado"}</td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
                <div className="tabla_two">
                    <h1>lista de préstamos</h1>
                    <table>
                        <thead>
                            <tr>
                                <th>libro</th>
                                <th>lector</th>
                                <th>fecha de prèstamo</th>
                            </tr>
                        </thead>
                        <tbody>
                            {prestamos?.map(pres => {
                                return(
                                    <tr key={pres.id}>
                                        <td>{pres.titulo}</td>
                                        <td>{pres.cliente}</td>
                                        <td>{pres.creacion}</td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
  )
}
