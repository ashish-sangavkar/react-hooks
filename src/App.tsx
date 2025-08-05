import './App.css'
import UseStateHook from './useStateHook/UseStateHook';
import UseEffectHook from './useEffectHook/useEffectHook';
import HomeComponent from './useContextHook/HomeComponent';
import SecondComponent from './useContextHook/SecondComponent';
import UseRefHookFocus from './useRef/useRefHookFocus';
import UseRefHookAvoidReRender from './useRef/UseRefHookAvoidReRender';
import Student from './customHooks/fetchDataFromApiHook/Student';
import Employees from './customHooks/Employees';

function App() {

  return (
    <>
      {/* <UseStateHook/> */}
      {/* <UseEffectHook/> */}
      <HomeComponent/>
      {/* <SecondComponent /> */}
      {/* <UseRefHookAvoidReRender/> */}
      {/* <UseRefHookFocus/> */}
      {/* <Student/>
      <Employees/> */}
    </>
  )
}

export default App
