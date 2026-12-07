import './nav.css'
import { Link } from 'react-router-dom'


export const Nav = () => {
  return (
    <div className='padre_nav'>
        <h1>📕📗📘 Mi biblioteca-Panel de control</h1>
        <div className="lista">
            <Link className='link' to={"/"}>
                <p>principal</p>
            </Link>
            <Link className='link' to={"/libro"}>
                <p>Mis libros</p>
            </Link>
            <Link className='link' to={"/prestamo"}>
                <p>préstamo</p>
            </Link>
        </div>
    </div>
  )
}
