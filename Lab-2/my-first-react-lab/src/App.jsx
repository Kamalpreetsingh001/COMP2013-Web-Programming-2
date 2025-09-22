import './App.css'
import Card from "./Components/Card";

function App() {
 
  return (
    <>
      <h1><u>Resorts Lite</u></h1>
      

      <div className="main-container">
        

        <Card image="src\assets\images\1.jpg"
         country="Indonesia" 
         name="Gili Air Hotel" 
         price="$589/night"
         ratings="4.8"/>
         


        <Card image="src\assets\images\2.jpg" 
        country="Seychelles" 
        name="Hilton Resort" 
        price="$629/night"
        ratings="4.2"/>

        <Card image="src\assets\images\3.jpg" 
        country="US Virgin Islands" 
        name="Goa Resort"  
        price="$485/night"
        ratings="3.5"/>

        <Card image="src\assets\images\4.jpg" 
        country="Bahamas" 
        name="Kuredu Resort" 
        price="$729/night"
        ratings="4.1"/>

        <Card image="src\assets\images\5.jpg" 
        country="Mauritius" 
        name="Trou D'eau Douce" 
        price="$877/night"
        ratings="4.9"/>

        <Card image="src\assets\images\6.jpg" 
        country="Bermuda" 
        name="Staniel Cay Hotel"  
        price="$365/night"
        ratings="3.2"/>


      </div>
    </>
  )
}

export default App
