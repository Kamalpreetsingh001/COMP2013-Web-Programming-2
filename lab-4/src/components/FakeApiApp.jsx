import {useState, useEffect} from "react";
import PostsContainer from "./PostsContainer";
import PostForm from "./PostForm";

export default function FakeApiApp(){


    // add API URL to fetch Posts 
    const URL = "https://jsonplaceholder.typicode.com/posts";
    //state to store posts data
    const [posts, setPosts] = useState([]);
    //loading state while fetching data
    const[loading, setLoading] = useState(true);
   
    //state to store values for new post input fields 
    const[post, setPost] = useState({ title: "", body: ""});


    // fetch posts only once when component loads 
    useEffect ( () => {

        fetchPosts();
    }, []);

    //this function is used to fetch posts from API 

    const fetchPosts = async () => {

        const response = await fetch(URL);
        const data = await response.json();
        console.log(data);
        setPosts(data);
        setLoading(false);
     }



     // hadle input and change and update post state

     const handleUpdate = (change) => {

        const inputName = change.target.name;
        const inputValue = change.target.value;


        setPost((previousPost) => {

            return {

                ...previousPost,
                [inputName]: inputValue,
            };
     });
    };

    //handle post submit and add new post to list 
    
     const handleSubmit = (e) => {
          e.preventDefault(); // stop the default actio to get request in the form 

        // create a new fake post object

        const duplicatePost ={
           
            title: post.title,
            body: post.body,
        };

        // add new post to the beginning of the posts array

        const updatedPosts = [duplicatePost, ...posts];
        setPosts(updatedPosts);

        // clean input fields after submission 
        setPost({title: "" , body: ""});

        
    
     };


     return (

        <div>
        <h1>Fake API Posts</h1>
       
         {loading && <h2>Loading...</h2> }


        <PostForm 

        newPost={post}
        handleUpdate= {handleUpdate}
        handleSubmit= {handleSubmit}
        />

        <PostsContainer posts ={posts} />
        </div>
     );

        
    
   

}