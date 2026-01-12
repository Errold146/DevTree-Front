import Header from "../components/Header";
import SearchForm from "../components/SearchForm";

export default function HomeView() {
    return (
        <>
            <Header />  

            <main 
                className="bg-gray-100 py-10 min-h-screen lg:bg-[url('/bg.svg')] bg-no-repeat bg-top-right lg:bg-size-[50%]"
            >
                <div className="max-w-5xl mx-auto mt-10">
                    <div className="lg:flex lg:justify-between lg:gap-10">
                        <div className="lg:w-1/2 px-10 lg:p-0 space-y-6">
                            <h1 className="text-6xl font-black">
                                Todas tus <span className="text-cyan-400">Redes Sociales</span> {' '}
                                en un enlace
                            </h1>

                            <p>
                                Únete a más de 200 mil developers compartiendo sus redes sociales. 
                                Comparte tu perfil de LinKedIn, GitHub, Facebook, Instagram y más.
                            </p>

                            <SearchForm />
                        </div>
                    </div>
                </div>
            </main>
        </>
    )
}
