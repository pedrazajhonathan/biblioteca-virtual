import { Nav } from "../nav/nav"
import './prestamos.css'
import { useContext } from "react"
import { Contextprovider } from "../context/contextProvider"


export const Prestamos = () => {

  const {prestamos, eliminar_2, cambiar} = useContext(Contextprovider)

  return (
    <div className="padre_prestamo">
        <Nav></Nav>
        <div className="container_prestamo">
          <h1>lista de préstamos</h1>
          <button onClick={() => eliminar_2()} className="eliminar">Eliminar todo</button>
          <div className="table_prestamo">
            <table>
              <thead>
                <tr>
                  <th>id</th>
                  <th>titulo</th>
                  <th>lector</th>
                  <th>fecha de entrega</th>
                  <th>fecha de devolución</th>
                  <th>quitar</th>
                </tr>
              </thead>
              <tbody>
                {prestamos?.map(pres => {
                  return(
                    <tr key={pres.id}>
                      <td>{pres.id.toString().padStart(2,"0")}</td>
                      <td>{pres.titulo}</td>
                      <td>{pres.cliente}</td>
                      <td>{pres.creacion}</td>
                      <td>{pres.devolucion}</td>
                      <td><button onClick={() => cambiar(pres.id, pres.libro_id)} className="botom">devolver</button></td>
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
