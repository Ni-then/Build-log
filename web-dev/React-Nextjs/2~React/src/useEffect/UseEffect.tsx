import { useEffect, useState } from "react";

const App = () => {
  
  const [data, setData] = useState([{ title: "new_entry" }]);
  // problem : mene toh sirf kaha tha setTimout sirf ek baar new_entry add krna pr yeh toh har ek second ke baad new_entry call kr raha hai 
  // when useState change , so re-render happens
  // useState hooks --> in all future re-render , it will not get re-initialized Note : on first render yes definitly this will re-initialzed

  
  // if the dependency array (2nd argument) is empty , so this function only runs on the first render (mount)
  useEffect(()=>{
    setTimeout(() => {
      setData([...data, { title: "new_entry" }]);
      console.log("log");
    }, 1000);
  },[])
  

  return (
    <div>
      <h1>hello</h1>
      {data.map((todo, index) => (
        <p key={index}>{todo.title}</p>
      ))}
    </div>
  );
};

export default App;