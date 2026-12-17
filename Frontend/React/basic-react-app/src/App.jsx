import "./App.css";
// import Title from "./Title.jsx";
import ProductTab from "./ProductTab.jsx";
import MsgBox from "./MsgBox.jsx";

function Desc() {
  return <h3>I am the Description</h3>;
}

function App() {
  return (
  <>
  <h2>Blockbuster Deals | Shop Now</h2>
  {/* <MsgBox userName="Abhijeet" textColor="green"/> */}
  <MsgBox userName="Bhumi" textColor="red"/>
    <ProductTab />
    {/* <Desc /> */}
    {/* <Title /> */}
  </> 
  )
}

export default App;
