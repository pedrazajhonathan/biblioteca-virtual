import { Nav } from "../nav/nav"
import './my_books.css'
import { useContext } from "react"
import { Contextprovider } from "../context/contextProvider"

export const My_books = () => {

  const {books,eliminar, dispatch} = useContext(Contextprovider)

  return (
    <div className='padre_libro'>
        <Nav></Nav>
        <div className="container_libro">
          <h1>catálogo de libros</h1>
          <button onClick={() => eliminar()} className="eliminar">Eliminar todo</button>
          <div className="table_libro">
            <table>
              <thead>
                <tr>
                  <th>id</th>
                  <th>titulo</th>
                  <th>categoria</th>
                  <th>autor</th>
                  <th>fecha de lanzamiento</th>
                  <th>estado</th>
                  <th>quitar</th>
                </tr>
              </thead>
              <tbody>
                {books?.map(libro => {
                  return(
                    <tr key={libro.id}>
                      <td>{libro.id.toString().padStart(2,"0")}</td>
                      <td>{libro.titulo}</td>
                      <td>{libro.categoria}</td>
                      <td>{libro.autor}</td>
                      <td>{libro.lanzamiento}</td>
                      <td className={libro.estado ? "disponible" : "agotado"}>{libro.estado ? "disponible" : "agotado"}</td>
                      <td><button onClick={() => dispatch({type:"quitar", id: libro.id})} className="botom">eliminar</button></td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
    </div>
  )
}
