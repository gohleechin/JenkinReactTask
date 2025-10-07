import {useEffect, useState} from 'react';

export const useFetch = (url) =>{
    const [data,setData] = useState(null);

    useEffect( () => {
        const fetchData = async () =>{
            const response = await fetch (url); //await wait fpr server response
            const result = await response.json(); // await is waiting for json conversion
            setData(result);
            console.log(result);
        }
        fetchData();
    },[url]);

    return {data};
}