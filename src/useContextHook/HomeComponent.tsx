import { useState } from "react"
import UserContext from "./UserContext";
import FirstComponent from "./FirstComponent";
import SecondComponent from "./SecondComponent";


const HomeComponent = () =>{

    const [userId, setUserId] = useState<string>("Ashish@123");

    return(
        <div>
            <UserContext.Provider value={{userId}}>
                <h1>Home Component {userId}</h1>
                <FirstComponent />
                {/* <SecondComponent /> */}
            </UserContext.Provider>
        </div>
    )
}

export default HomeComponent;