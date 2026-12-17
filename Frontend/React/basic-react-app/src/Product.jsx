import "./Product.css";
import Price from "./Price"

// function Product({ title, price = 1, features = [] }) { //by default price = 1
function Product({ title, idx }) { 
    // console.log(features);
    // let isDiscount = price > 30000;
    // const list = features.map((feature) => <li key={feature}>{feature}</li>); // here we actually use map
    // let styles = {backgroundColor : isDiscount ? "pink": null};
    let oldPrices = ["12,495", "11,900", "1599", "599"]
    let newPrices = ["8,999", "9,199", "899", "278"]; 
    let description = [["8,000 DPI", "5 Programmable buttons"],
                       ["intutive surface", "designed for iPad Pro"],
                       ["designed for iPad Pro", "intutive surface"], 
                       ["wireless", "optical orientation"]
                    ]; 
    return (
        // <div className="Product" style={styles}>
        <div className="Product">
            {/* <h3>{title}</h3> */}
            {/* <h5>Price : {price}</h5> */}
            {/* <p>{features}</p> rather than use features only i have to use as list*/}
            {/* <p>{list}</p> */}
            {/* {price > 30000 ? <p>"Discount of 5%"</p>: <a href="/">Get Discount</a>} */}
            {/* {price > 30000 ? <p>"Discount of 5%"</p>: null} */}
            {/* {isDiscount && <p>"Discount of 5%"</p>} */}
            <h4>{title}</h4>
            <p>{description[idx][0]}</p>
            <p>{description[idx][1]}</p>
            <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]}/>
        </div>
    )
}

export default Product;