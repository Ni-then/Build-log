const App = () => {
  const response = [
    {
      title: "My First Post",
      description: "Today I learned about props in React.",
      username: "john_doe",
    },
    {
      title: "Understanding State",
      description: "useState helps a component remember values.",
      username: "priya_codes",
    },
    {
      title: "TypeScript Basics",
      description: "Types help catch errors before running the code.",
      username: "aman_dev",
    },
    {
      title: "Learning in Public",
      description: "Sharing my progress keeps me consistent.",
      username: "neha_builds",
    },
  ];
  // This interval runs in every 1 second
  setInterval(()=>{
    console.log("RUN!!")
    response.push({
      title:"new_push",
      description:"new_description",
      username:"new_username"
    })
    console.log(response)
  },1000)


  return (
    <div>
      {response.map((post) => {
        return (
          <PostComponent
            key={post.id}
            title={post.title}
            description={post.description}
            username={post.username}
          />
        )
      })}
      


    </div>
  )
}
type postProps = {
  title: string;
  description: string;
  username: string;
};
export function PostComponent({title,description,username}:postProps){
  return(
    <div className="bg-black text-white border-solid border-2 border-red-500">
      <p>{title}</p>
      <p>{description}</p>
      <p>{username}</p>
    </div>
  )

}

export default App