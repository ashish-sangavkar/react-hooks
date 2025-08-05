import { useState, useEffect } from "react";


const UseEffectHook = () =>{

    const [count, setCount] = useState<number>(0);

    useEffect(()=>{
        console.log("Component Mounted...");

        return ()=>{
            console.log("Component is Unmounted...");  
        }
    }, []);

    useEffect(()=>{
        if(count>0)
            console.log("Component is Updated...");
    }, [count]);

    const handlebutton = (event:any) =>{
        if(event.target.textContent==="Increase")
            setCount(count+1);
        else
            if(count === 0)    
                setCount(0);
            else    
                setCount(count-1);
    }
    return(
        <>
            <h1>{count}</h1>
            <button type="submit" onClick={handlebutton}>Increase</button>
            <button type="submit" onClick={handlebutton}>Decrease</button>
        </>
    )
}

export default UseEffectHook;