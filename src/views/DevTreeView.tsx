import { toast } from "sonner";
import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { isValidUrl } from "../utils";
import { social } from '../data/social';
import { updateProfile } from "../api/DevTreeAPI";
import DevTreeInput from "../components/DevTreeInput";
import type { User, DevTreeLink, SocialNetwork } from "../types";

export default function DevTreeView() {

    const [devTreeLinks, setDevTreeLinks] = useState(social)

    const queryClient = useQueryClient()
    const user: User = queryClient.getQueryData(['user'])!

    useEffect(() => {
        const updatedData = devTreeLinks.map(item => {
            const userLink = user.links ? JSON.parse(user.links).find((link: DevTreeLink) => link.name === item.name) : null
            if (userLink) {
                return {
                    ...item,
                    url: userLink.url,
                    enabled: userLink.enabled,
                    id: userLink.id || 0
                }
            }
            return item
        })
        setDevTreeLinks(updatedData)
    }, [user])

    const { mutate } = useMutation({
        mutationFn: updateProfile,
        onError: (err) => {
            toast.error(err.message)
        },
        onSuccess: () => {
            toast.success("Actualizado correctamente")
        }

    })

    useEffect(() => {
        if (!user.links) return
        
        const updatedData = devTreeLinks.map(item => {
            const userLink = JSON.parse(user.links!).find((link: DevTreeLink) => link.name === item.name)
            if ( userLink ) {
                return {...item, url: userLink.url, enabled: userLink.enabled, id: userLink.id || 0}
            }
            return item
        })

        setDevTreeLinks(updatedData)
    }, [])
    

    const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const updateLinks = devTreeLinks.map(link => link.name === e.target.name ? {...link, url: e.target.value} : link)

        setDevTreeLinks(updateLinks)
    }

    const links: SocialNetwork[] = JSON.parse(user.links ?? '[]')

    const handleEnabledLink = (socialNetwork: string) => {
        const updateLinks = devTreeLinks.map(link => {
            if (link.name === socialNetwork) {
                if (isValidUrl(link.url)) {
                    return {...link, enabled: !link.enabled} 

                } else {
                    toast.error("URL Inválida")
                }
            }
            return link
        })
        setDevTreeLinks(updateLinks)

        const selectedSocialNetwork = updateLinks.find(link => link.name === socialNetwork)
        
        // Actualizar o agregar el enlace en la lista
        let updatedItems: SocialNetwork[] = []
        
        if (links.some(link => link.name === socialNetwork)) {
            // Si ya existe, actualizamos su estado enabled
            updatedItems = links.map(link => {
                if ( link.name === socialNetwork ) {
                    return {
                        ...link,
                        enabled: selectedSocialNetwork!.enabled
                    }
                }
                return link
            })
        } else {
            // Si no existe, lo agregamos
            const newItem = { ...selectedSocialNetwork!, id: 0 }
            updatedItems = [...links, newItem]
        }

        // Reorganizar todos los IDs secuencialmente para enlaces habilitados
        let currentId = 0
        updatedItems = updatedItems.map(link => {
            if (link.enabled) {
                currentId++
                return { ...link, id: currentId }
            }
            return { ...link, id: 0 }
        })

        queryClient.setQueryData(['user'], (prevData: User) => {
            return {
                ...prevData,
                links: JSON.stringify(updatedItems)
            }
        })
    }

    return (
        <>
            <div className="space-y-5">
                {devTreeLinks.map(item => (
                    <DevTreeInput 
                        key={item.name} 
                        item={item} 
                        handleUrlChange={handleUrlChange} 
                        handleEnabledLink={handleEnabledLink}
                    />
                ))}

                <button
                    className="bg-cyan-400 hover:bg-cyan-300 transition-colors duration-300 p-2 text-lg w-full uppercase text-slate-600 rounded-lg font-bold shadow-md"
                    onClick={() => {
                        const userData: User = queryClient.getQueryData(['user'])!
                        mutate(userData)
                    }}
                >Guardar Cambios</button>
            </div>
        
        </>
    )
}
