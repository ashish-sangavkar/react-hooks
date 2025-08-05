import { useState, useEffect } from "react";

interface FetchResult<T> {
    data:T | null,
    loading:boolean
}

const useFetch = <T,>(url:string): FetchResult<T> => {

    const [data, setData] = useState<T | null>(null);

    const [loading, setLoading] = useState<boolean>(true);

    const fetchData = async (url:string) =>{
        try {
            const data = await fetch(url);
            if(!data.ok)
                throw new Error(`HTTP error! status: ${data.status}`);
            const jsonData = await data.json();
            setData(jsonData);
        } catch (error) {
            console.log("log error: "+error);  
        } finally{
            setLoading(false);
        }
    }

    useEffect(()=>{

        fetchData(url);

    }, [url]);
    
    

    return{data, loading};
};

export default useFetch;