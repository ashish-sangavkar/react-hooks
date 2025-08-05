import {useRef, useEffect} from 'react';
const UseRefHookFocus = () =>{

    const inputRef = useRef<HTMLInputElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    useEffect(()=>{
        inputRef.current?.focus();
        
    }, [inputRef])

    return(
        <div>
            <input type="text" placeholder='enter your name'ref={inputRef}/>
        </div>
    )
}
export default UseRefHookFocus;