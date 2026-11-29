import { useState } from "react";

const UseState = () => {
  const [data,setData] = useState([])
  // let data = []  // no state variable --> no render ---> no update in component
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      // .then((ele) => data = ele );
      .then((ele)=>setData(ele))

  return <div>{JSON.stringify(data)}</div>;
};

export default UseState;