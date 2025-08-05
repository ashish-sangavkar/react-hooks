import { useEffect, useRef, useState } from "react";

const UseRefHookAvoidReRender = () =>{
    
    const [count, setCount] = useState<number>(0);

    const countRef = useRef<number>(0);

    useEffect(()=>{
        countRef.current = count;
    }, [count])

    return(
        <div>
            <h1>{count}</h1>
            <h1>{countRef.current}</h1>
            <button onClick={()=>setCount(count+1)}>Increase</button>
        </div>
    )
}
export default UseRefHookAvoidReRender;