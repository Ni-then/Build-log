import { useState } from 'react'

const App = () => {
  return (
    <div>
      <ToggleMessagge/>
    </div>
  )
}
export const ToggleMessagge = () =>{
  const [isVisible,setIsVisible] = useState(false)
  // const isVisiblle = true;
  // when the value of a state variable changes
  // the component that uses the state variable re-render
  // let isVisible = true; // not working bcz its not state variable --> no re-render
  function toggle(){
    // isVisible = !isVisible
    setIsVisible(!isVisible)
  }
  return (
    <div>
      <button onClick={toggle}>
        Toogle message
      </button>
      {isVisible && <p>This message is conditionaly render</p>}
    </div>
  )

}
export default App