import { useContext } from "react"
import UserContext from "./UserContext";
import SecondComponent from "./SecondComponent";


const FirstComponent = () =>{
    const userContext = useContext(UserContext);
    return(
        <div>
            {/* <h1>First Component {userContext?.userId}</h1> */}
            <h1>First Component</h1>
            <SecondComponent/>
        </div>
    )
}

export default FirstComponent;