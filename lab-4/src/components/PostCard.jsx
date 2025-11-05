export default function PostCard({title, body}) {

return (

    <div style = {{width: "700px",
    margin: "40px auto",
    padding: "20px",
    backgroundColor: "#f9f9f9",
    borderRadius: "10px",
    boxShadow: "0 4px 8px",
   marginBottom: "20px",
   border: "1px solid #ddd",


}}>
        <h3>{title}</h3> 
        
        <p>{body}</p>
        </div>
);

}