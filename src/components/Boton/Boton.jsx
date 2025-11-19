import "./boton.css"
import { useNavigate } from "react-router-dom"


export const Boton = ({texto,goTo}) => {
    const navigate= useNavigate()
  return (
 <button className="boton" onClick={()=>navigate(goTo)}>{texto}</button>
  )
}
