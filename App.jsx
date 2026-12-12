import React from "react";
import ReactDOM from 'react-dom/client';

// React.createElement = its a Object
// root.render = jab object se simple html mein convert krta hai render or UI pr show krata hai
// const heading  = React.createElement('h1', {id: "heading"}, "Hello world");
// console.log("REACT",heading);

// JSX (transpiled before it reaches the JS) - VITE - Babel
// JSX => Babel transpiles it to React.createElement => ReactElement-JS Object => HTMLElement(render)

// Its a react element
// const jsxheading = <h1 id="heading" className="head">Namaste React using JSX</h1>;
// ye JSX hai htmlnahi hai jaise HTML mein class likhte hai bss yaha className likhte hai jo ki JS mein likhte hai
// esliye ye JSX hai HTML nahi
// console.log("JSX", jsxheading);


// React Functional Component
 // IF function return a react element its a functional component
 // If function return a piece of JSX its a functional component
// const headingComponent = () => {
//     return <h1 className="heading">Namaste React functional Component</h1>;
// }

// const headingComponent2 = () => <h1 className="heading">Namaste React functional Component</h1>

// const headingComponent3 = () => (
//     <h1 className="heading">Namaste React</h1>
// )
// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(heading)


// root.render(heading) : element ko toh hum direct render krlete hai but component ko asa nahi krte
// root.render(<headingComponent3/>) : asa component ko render krte hai


// for example
const Title =  (<h1 className="head">Namaste React with JSX</h1>)
// COMPONENT COMPOSITION 
// Ab bahut sarre log puchte hai component composition kya hota hai ye hota hai, jaise humne 
// title ko yaha likha kissi bhi functional component mein dusre functional component ko call krte hai 
// usa kehte hai
const HeadingComponent = () => (
    <div id="container">
       <Title />
       <h1 className="heading">Namaste React functional Component</h1>
    </div>
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<HeadingComponent />);