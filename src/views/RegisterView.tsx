import { toast } from "sonner";
import { isAxiosError } from "axios";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

import api from "../config/axios";
import type { RegisterForm } from "../types";
import ErrorMessage from "../components/ErrorMessage";

export default function RegisterView() {

    const location = useLocation()
    const navigate = useNavigate()

    const initialValues = {
        name: '',
        email: '',
        handle: location?.state?.handle || '',
        password: '',
        password_confirmation: ''
    }

    const { register, watch, reset, handleSubmit, formState: {errors} } = useForm<RegisterForm>({defaultValues: initialValues})

    const pass = watch("password")

    const handleRegister = async (formData: RegisterForm) => {
        try {
            const { data } = await api.post('/auth/register', formData)
            toast.success(data)

            reset()
            navigate('/auth/login')

        } catch (error) {
            if ( isAxiosError(error) && error.response ) {
                toast.error(error.response.data.error)
            }
        }
    }

    return (
        <>
            <h1 className="text-4xl text-white font-bold">Crear Cuenta</h1>

            <form 
                onSubmit={handleSubmit(handleRegister)}
                className="bg-white px-5 py-20 rounded-lg space-y-10 mt-10"
            >
                <div className="grid grid-cols-1 space-y-3">
                    <label htmlFor="name" className="text-2xl text-slate-500">Nombre</label>
                    <input
                        id="name"
                        type="text"
                        placeholder="Tu Nombre"
                        className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
                        {...register('name', {
                            required: "El nombre es requerido."
                        })}
                    />
                    {errors.name?.message && <ErrorMessage>{errors.name.message}</ErrorMessage>}
                </div>

                <div className="grid grid-cols-1 space-y-3">
                    <label htmlFor="email" className="text-2xl text-slate-500">Email</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Email de Registro"
                        className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
                        {...register('email', {
                            required: "El email es requerido.",
                            pattern: {
                                value: /\S+@\S+\.\S+/,
                                message: "Email Inválido.",
                            },
                        })}
                    />
                    {errors.email?.message && <ErrorMessage>{errors.email.message}</ErrorMessage>}
                </div>

                <div className="grid grid-cols-1 space-y-3">
                    <label htmlFor="handle" className="text-2xl text-slate-500">Handle</label>
                    <input
                        id="handle"
                        type="text"
                        placeholder="Nombre de usuario: sin espacios"
                        className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
                        {...register('handle', {
                            required: "El handle es requerido."
                        })}
                    />
                    {errors.handle?.message && <ErrorMessage>{errors.handle.message}</ErrorMessage>}
                </div>

                <div className="grid grid-cols-1 space-y-3">
                    <label htmlFor="password" className="text-2xl text-slate-500">Password</label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Password de Registro"
                        className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
                        {...register('password', {
                            required: "El password es requerido.",
                            minLength: {
                                value: 8,
                                message: "Mínimo 8 caracteres."
                            }
                        })}
                    />
                    {errors.password?.message && <ErrorMessage>{errors.password.message}</ErrorMessage>}
                </div>

                <div className="grid grid-cols-1 space-y-3">
                    <label htmlFor="password_confirmation" className="text-2xl text-slate-500">Repetir Password</label>
                    <input
                        id="password_confirmation"
                        type="password"
                        placeholder="Repetir Password"
                        className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
                        {...register('password_confirmation', {
                            required: "Debes repetir el password.",
                            validate: (value) => value === pass || "Los password's deben ser iguales."
                        })}
                    />
                    {errors.password_confirmation?.message && <ErrorMessage>{errors.password_confirmation.message}</ErrorMessage>}
                </div>

                <input
                    type="submit"
                    className="bg-cyan-400 hover:bg-cyan-300 transition-colors duration-300 p-3 text-lg w-full uppercase text-slate-600 rounded-lg font-bold cursor-pointer"
                    value='Crear Cuenta'
                />  
            </form>

            <nav className="mt-10">
                <Link 
                    to={"/auth/login"}
                    className="text-center text-white text-lg block hover:underline"
                >
                    ¿Ya tienes cuenta? Iniciar Sesión
                </Link>
            </nav>
        </>
    )
}
