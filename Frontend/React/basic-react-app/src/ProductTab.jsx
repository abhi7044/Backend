import Product from "./Product.jsx"; 
function ProductTab() {
    // let options = [<li>"hi-tech"</li>, <li>"durable"</li>, <li>"fast"</li>];
    // let options = ["hi-tech", "durable", "fast"];
    let styles = {
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center"
    };
    return (
        <div style={styles}>
            {/* <Product title="phone" price={30000} features={options} /> */}
            {/* <Product title="phone" price={30000} /> */}
            {/* <Product title="phone" price={30000} features={["hi-tech", "durable", "fast"]} /> directely bhi kisi object ko pass kar skte hai  */}
            {/* <Product title="laptop" price={40000}/> */}
            {/* <Product title="pen" price={10}/> */}
            
            <Product title="Logitech MX Master" idx={0}/>
            <Product title="Apple Pencil (2nd Gen)" idx={1}/>
            <Product title="Zebronics Zeb-transformer" idx={2}/>
            <Product title="Petronics Toad 23" idx={3}/>
        </div>
        
    );
}

export default ProductTab;