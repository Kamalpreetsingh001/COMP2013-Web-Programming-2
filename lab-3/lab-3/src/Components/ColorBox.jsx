
export default function ColorBox({colors}) {

  

return ( 
    <div className= "ColorBoxesContainer">
     {colors.map((color, index) => (
        <div 
        className="ColorBox"
        key={index}
        style={{backgroundColor: color}}


        // I searched online information that how to change the colour when clicked the box and I comment out the link for that website below
        // https://www.bing.com/search?q=how%20to%20generate%20random%20color%20in%20javascript&FORM=ARPSEC&PC=ARPL&PTAG=30225

        onClick={(colorchange) => {
        const color = "#" + Math.floor(Math.random() * 16777215).toString(16);
        return colorchange.target.style.backgroundColor = color;
}}>

     
        </div>
    ))}
  
    </div>
  );
}
