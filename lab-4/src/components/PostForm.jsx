export default function PostForm({ newPost, handleUpdate, handleSubmit}) {

return (

<div style = {{ marginBottom: "20px"}}>
<div style = {{width: "700px",
    margin: "40px auto",
    padding: "20px",
    backgroundColor: "#f9f9f9",
    borderRadius: "10px",
    boxShadow: "0 4px 8px",
   marginBottom: "20px",
   border: "1px solid #ddd",


}}>
<form  onSubmit={handleSubmit} >
<label htmlFor="Title">Title</label>
<input 
         type = "text"
        name= "title"
        value={newPost.title}
          onChange={handleUpdate}
          required
          
        />
        <br/>
        <br/>
        <label htmlFor="Body">Body:</label>
        <textarea
          name="body"
          value={newPost.body}
          onChange={handleUpdate}
          required
        />

        <br/>
        <br/>

          <button
        type="submit"
       
        style={{ borderRadius: "10px", margin: "20px auto", border: "1px solid #ddd",boxShadow: "0 8px 16px" }}
      >Add Post
      </button>
        
        </form>
      </div>

      
</div>
);
}

