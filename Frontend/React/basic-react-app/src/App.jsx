import "./App.css";
import Title from "./Title.jsx";
import ProductTab from "./ProductTab.jsx";

function Desc() {
  return <h3>I am the Description</h3>;
}

function App() {
  return (
  <>
    <ProductTab />
    <Desc />
    <Title />
  </> 
  )
}

export default App;
