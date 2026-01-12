import type { SocialNetwork, UserHandle } from "../types"

interface Props {
    data: UserHandle
}

export default function HandleData({ data }: Props) {

    const links: SocialNetwork[] = JSON.parse(data.links!).filter((link: SocialNetwork) => link.enabled)

    return (
        <div className="space-y-6 text-white">
            <p className="text-5xl text-center font-bold">{data.handle}</p>

            {data.image && <img src={data.image} alt={`Imagen de: ${data.handle}`} className="mx-auto max-w-62.5" />}

            <p className="text-lg text-center font-semibold">{data.description}</p>

            <div className="mt-20 flex flex-col gap-6">
                {links.length 
                    ? links.map(link => (
                        <a
                            key={link.name}
                            className="bg-white px-5 py-2 flex items-center gap-5 rounded-lg"
                            href={link.url}
                            target="_blank"
                            rel="noreferrer noopener"
                        >
                            <img src={`/social/icon_${link.name}.svg`} alt={`Red Social de: ${link.name}`} className="w-12" />
                            <p className="text-black text-lg">Visita mi: <span className="font-bold capitalize">{link.name}</span></p>
                        </a>
                    ))
                    : <p className="text-center text-xl font-semibold">No hay enlaces en este perfil</p>
                }
            </div>
        </div>
    )
}
