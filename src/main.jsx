import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Home } from './home/home'
import { Prestamos } from './Prestamos/Prestamos'
import { My_books } from './my_books/my_books'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Context } from './context/context'

const router = createBrowserRouter([
  {
    path:"/",
    element:<Home></Home>
  },
  {
    path:"libro",
    element:<My_books></My_books>
  },
  {
    path:"prestamo",
    element:<Prestamos></Prestamos>
  }
])

createRoot(document.getElementById('root')).render(
  <Context>
  <StrictMode>
    < RouterProvider router={router}/>
  </StrictMode>,
  </Context>
)
