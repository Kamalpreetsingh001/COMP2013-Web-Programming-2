import PostCard from "./PostCard";


export default function PostsContainer({ posts }) {

return (


<div style = {{width: "700px",
    margin: "40px auto",
    padding: "20px",
    backgroundColor: "#f9f9f9",
    borderradius: "10px",
    boxShadow: "0 4px 8px",
   marginBottom: "20px",
   border: "1px solid ddd",


}}>
{posts.map((post) => (

    <PostCard 
    
    {...post}

    key= {post.id}
     />
))}

</div>

)

}