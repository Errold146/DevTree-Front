import { Link } from "react-router-dom";

export default function HomeNavigation() {
    return (
        <>
            <Link
                className="bg-lime-500 hover:bg-lime-400 transition-colors duration-300 p-2 text-slate-800 uppercase font-black text-xs rounded-lg cursor-pointer"
                to='/auth/login'
            >
                Iniciar Sesión
            </Link>   
            
            <Link
                className="bg-cyan-500 hover:bg-cyan-400 transition-colors duration-300 p-2 text-slate-800 uppercase font-black text-xs rounded-lg cursor-pointer ml-3"
                to='/auth/register'
            >
                Crear Cuenta
            </Link>   
        </>
    )
}
