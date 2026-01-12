import { useQueryClient } from "@tanstack/react-query"

export default function AdminNavigation() {

    const queryClient = useQueryClient()

    const logout = () => {
        localStorage.removeItem('AUTH_TOKEN')
        queryClient.invalidateQueries({queryKey: ['user']})
    }

    return (
        <button
            className="bg-lime-500 hover:bg-lime-400 transition-colors duration-300 p-2 text-slate-800 uppercase font-black text-xs rounded-lg cursor-pointer"
            onClick={logout}
        >
            Cerrar Sesión
        </button>
    )
}
