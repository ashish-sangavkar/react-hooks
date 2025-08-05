import { useState } from "react"

type User = {
    name:string,
    age:number
}
const UseStateHook = () => {

    const [count, setCount] = useState<number>(0);

    const [user, setUser] = useState<User>({
        name:"Ashish Sangavkar",
        age:24
    });

    const handleUserButton = (event:any) =>{
        setUser({
            name:"Akshay Malkar",
            age:25
        });
    }

    const handleButton = (value: string) => {
        if (value === 'count++')
            setCount(count + 1);
        else
            if (count === 0)
                setCount(0);
            else
                setCount(count - 1);
    }
    return (
        <div>
            <h1>{count}</h1>
            <button onClick={() => handleButton("count++")}>Count++</button>
            <button onClick={() => handleButton("count--")}>Count--</button>
            <br></br><br></br>
            <h1>Username is {user.name} and age is {user.age}</h1>
            <button onClick={handleUserButton}>Change User</button>
        </div>
    )
}

export default UseStateHook;


// The useState hook in React is used to add state (data) to functional components.
// It allows your component to keep track of dynamic data and re-render when that data changes.
// we can store string, number, boolean, array, object, any custom types in useState.

// Syntax:     const [current_valve, function_to_update_current_value] = useState<Type>(initilize);
// Example:    const [count, setCount] = useState<number>(0);