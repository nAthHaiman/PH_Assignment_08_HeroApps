import axios from "axios";
import { useEffect, useState } from "react"

const useApplications=() =>{
    
    const [applications , setApplications] = useState([])
    const [loading , setLoading] = useState(true);


    useEffect(()=> {
        setLoading(true);
        axios('../public/data.json').then(res => setApplications(res.data)).finally(() => setLoading(false))
    } , [])

    return {applications , loading }
}
export default useApplications;