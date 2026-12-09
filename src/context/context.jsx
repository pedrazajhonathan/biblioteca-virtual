import { Contextprovider } from "./contextProvider"
// 1. IMPORTAMOS useEffect PARA DETECTAR CUANDO CAMBIAN LOS ARREGLOS Y GUARDARLOS
import { useState, useReducer, useEffect } from "react"

// =========================================================================
// FUNCIONES DE PERSISTENCIA (CARGA INICIAL DESDE LOCALSTORAGE)
// Se colocan afuera y arriba para que React las ejecute una sola vez antes
// de dibujar la pantalla y no se vuelvan a crear en cada renderizado.
// =========================================================================

// Función para cargar los LIBROS guardados al abrir la app
const cargarLibrosIniciales = (valorPorDefecto) => {
    // Busca en la memoria del navegador bajo la clave "mis_libros"
    const librosGuardados = localStorage.getItem("mis_libros")
    
    // Si existen datos guardados, los convierte de texto (JSON) a un arreglo real de JS.
    // Si es la primera vez que abre la app (null), devuelve el arreglo vacío [] (valorPorDefecto).
    return librosGuardados ? JSON.parse(librosGuardados) : valorPorDefecto
}

// Función para cargar los PRÉSTAMOS guardados al abrir la app
const cargarPrestamosIniciales = (valorPorDefecto) => {
    // Busca en la memoria del navegador bajo la clave "mis_prestamos"
    const prestamosGuardados = localStorage.getItem("mis_prestamos")
    
    // Si hay préstamos previos los devuelve convertidos en arreglo; si no, inicia vacío []
    return prestamosGuardados ? JSON.parse(prestamosGuardados) : valorPorDefecto
}

// =========================================================================
// COMPONENTE PRINCIPAL DEL CONTEXTO
// =========================================================================

export const Context = ({children}) => {

    // estados para los datos del libro
    const [titulo, settitulo] = useState("")
    const [autor, setautor] = useState("")
    const [categoria, setcategoria] = useState("")
    const [lanzamiento, setlanzamiento] = useState("")

    // estados para los datos del prestamo
    const [cliente, setcliente] = useState("")
    const [pres_titulo, setpres_titulo] = useState("")
    const [devolucion, setdevolucion] = useState("")

    // funcion para capturar los datos del libro
    const titulo_info = ({target}) => {
        settitulo(target.value)
    }
    const autor_info = ({target}) => {
        setautor(target.value)
    }
    const categoria_info = ({target}) => {
        setcategoria(target.value)
    }
    const lanzamiento_info = ({target}) => {
        setlanzamiento(target.value)
    }

    // funcion para capturar los datos del prestamo
    const cliente_info = ({target}) => {
        setcliente(target.value)
    }
    const pres_titulo_info = ({target}) => {
        setpres_titulo(target.value)
    }
    const devolucion_info = ({target}) => {
        setdevolucion(target.value)
    }
    
    // estados de los errores 
    const [ti_error, setti_error] = useState("")
    const [autor_error, setautor_error] = useState("")
    const [cate_error, setcate_error] = useState("")
    const [lanza_error, setlanza_error] = useState("")

    const [cliente_error, setcliente_error] = useState("")
    const [pre_error, setpres_error] = useState("")
    

    // =====================================================================
    // CREANDO EL ESTADO DEL LIBRO (CON CARGA INICIAL)
    // =====================================================================
    const [books, dispatch] = useReducer((state, action) => {
        switch(action.type){
            case "add_book":{
                return [...state, {
                    titulo: action.titulo,
                    autor: action.autor,
                    categoria: action.categoria,
                    lanzamiento: action.lanzamiento,
                    id: action.id,
                    estado: true,
                }]
            }
            case "estado":{
                return state.map(libro => {
                    if(libro.titulo === action.nombre_buscado){
                        return {...libro, estado:action.estado}
                    }else{
                        return libro
                    }
                })
            }
            case "quitar":{
                return state.filter(libro => libro.id !== action.id)
            }
            case "eliminar":{
                return action.data
            }
            case "cambiar":{
                return state.map(libro => {
                    if(libro.id === action.id){
                        return {...libro, estado : true}
                    }else{
                        return libro
                    }
                })
            }
            default:{
                return state
            }
        }
    // 2. AQUÍ PASAMOS: (funcionReducer, estadoPorDefecto [], funcionQueLeeLocalStorage)
    }, [], cargarLibrosIniciales)

    // =====================================================================
    // ESTADO DEL PRÉSTAMO (CON CARGA INICIAL)
    // =====================================================================
    const [prestamos, dispatch_2] = useReducer((state, action) => {
        switch(action.type){
            case "add_pres":{
                return [...state, {
                    id:action.id,
                    cliente: action.cliente,
                    titulo: action.titulo,
                    creacion:action.creacion,
                    devolucion:action.devolucion,
                    libro_id:action.libro_id,
                }]
            }
            case "eliminar":{
                return action.data
            }
            case "quitar":{
                return state.filter(pres => pres.id !== action.id)
            }
            default:{
                return state
            }
        }
    // 3. IGUAL QUE CON LIBROS: INICIA EN [] PERO PRIMERO REVISA SI HAY DATOS GUARDADOS
    }, [], cargarPrestamosIniciales)

    // =====================================================================
    // EFECTOS PARA GUARDAR AUTOMÁTICAMENTE CADA VEZ QUE HAY CAMBIOS
    // =====================================================================

    // Este useEffect vigila al arreglo "books". Apenas agregues un libro o cambie 
    // su estado (disponible/agotado), lo convierte a texto y lo guarda en localStorage.
    useEffect(() => {
        localStorage.setItem("mis_libros", JSON.stringify(books))
    }, [books])

    // Este useEffect vigila al arreglo "prestamos". Apenas registres un préstamo nuevo,
    // actualiza la memoria del navegador automáticamente.
    useEffect(() => {
        localStorage.setItem("mis_prestamos", JSON.stringify(prestamos))
    }, [prestamos])


    // funcion de agregar libros 
    const add_book = () => {
        if(titulo && autor && categoria && lanzamiento){
            
            setti_error("")
            setautor_error("")
            setcate_error("")
            setlanza_error("")

            dispatch({
                type:"add_book",
                id: crypto.randomUUID().slice(0 , 6),
                titulo: titulo.trim().toLowerCase(),
                autor: autor,
                categoria: categoria,
                lanzamiento: lanzamiento,
            })

            setautor("")
            setcategoria("")
            setlanzamiento("")
            settitulo("")

        }else{
            validacion_book()
        }
    }
    
    const add_pres = () => {
        let fecha = new Date()
        if(cliente && pres_titulo && devolucion){
            setcliente_error("")
            setpres_error("")
            if(books){
                const libro_encontrado = books.find((libro) => libro.titulo === pres_titulo)

                if(!libro_encontrado){
                    alert("libro no encontrado")
                }

                if(libro_encontrado.estado === true){
                    dispatch_2({
                        type:"add_pres",
                        cliente: cliente,
                        id: crypto.randomUUID().slice(0, 8),
                        titulo: pres_titulo.trim().toLowerCase(),
                        libro_id: libro_encontrado.id,
                        creacion:`${fecha.getDate().toString().padStart(2,"0")}/${fecha.getMonth() + 1}/${fecha.getFullYear()}`,
                        devolucion:devolucion
                    })
                    cambiar_estado()
                    vaciar_data()
                }else{
                    alert("libro no disponible")
                    vaciar_data()
                }

            }else{
                return
            }
        }else{
            validacion_pres()
        }
    }

    const vaciar_data = () => {
        setcliente("")
        setdevolucion("")
        setpres_titulo("")
    }
    
    const validacion_pres = () => {
        if(cliente){
            setcliente_error("")
        }else{
            setcliente_error("ingrese el nombre")
        }
        
        if(pres_titulo){
            setpres_error("")
        }else{
            setpres_error("ingrese el titulo")
        }
    }

    const validacion_book = () => {
        if(titulo){
            setti_error("")
        }else{
            setti_error("ingrese el titulo")
        }

        if(autor){
            setautor_error("")
        }else{
            setautor_error("ingrese el autor")
        }

        if(categoria){
            setcate_error("")
        }else{
            setcate_error("ingrese la categoria")
        }

        if(lanzamiento){
            setlanza_error("")
        }else{
            setlanza_error("ingrese la fecha")
        }
    }

    const cambiar_estado = () => {
        dispatch({
            type:"estado",
            nombre_buscado: pres_titulo,
            estado: false
        })
    }

   //funcin para cambiar el estado de nuevo cuando el prestamo finalize

   const cambiar = (id, id_libro) => {
       dispatch({
           type:"cambiar",
           estado: true,
           id: id_libro
        })
        dispatch_2({
            type: "quitar",
            id : id
        })
   }

    //funcion aliminar data

    const eliminar = () => {
        dispatch({
            type:"eliminar",
            data: []
        })
    }
    const eliminar_2 = () => {
        dispatch_2({
            type:"eliminar",
            data: []
        })
    }

  return (
    <Contextprovider.Provider value={{titulo, autor, categoria, lanzamiento, titulo_info, autor_info, categoria_info, lanzamiento_info, books, prestamos , add_book, cliente, pres_titulo, devolucion,cliente_info, pres_titulo_info, devolucion_info, add_pres, ti_error, lanza_error, cate_error, autor_error, pre_error, cliente_error, eliminar, eliminar_2,dispatch, cambiar}}>
        {children}
    </Contextprovider.Provider>
  )
}
