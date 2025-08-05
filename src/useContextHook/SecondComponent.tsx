import { useContext } from "react"
import UserContext from "./UserContext";


const SecondComponent = () =>{

    const userContext = useContext(UserContext);

    return(
        <div>
            <h1>Second Component {userContext?.userId}</h1>
        </div>    
    )
}

export default SecondComponent