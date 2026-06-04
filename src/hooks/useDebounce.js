import { useEffect, useState } from "react"

export const useDebounce = (value,delay) => {
    const [debounceValue,setDebounceValue] = useState(value)
    useEffect(()=>{
        const handler = setTimeout(() =>{
            setDebounceValue(value)
            console.log(debounceValue)
        },delay)

        return () => {
            clearTimeout(handler)
        }
    },[value,delay])
    return debounceValue
}
