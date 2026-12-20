import { useState } from "react";

export default function Counter() {
  // let count = 0;

  // function incCount() {
  //     count += 1;
  //     console.log(count);
  // }

  // use state
//   let incCount = () => {
    // count = count + 1;
    // console.log(count);
//   };

  // use state
  let [count, setCount] = useState(0); //intialization line 
  console.log("component is rendered");   
  console.log(`count = ${count}`);

  let incCount = () => {
    setCount(count + 1);
    console.log(`inside incCount, count = ${count}`); //count update ho rha hai after the rerender
  };
 
  return (
    <div>
      <h3>Count = {count}</h3>
      <button onClick={incCount}>Increase Count</button>
      {/* <h3>Count</h3>
            <button>Increase Count</button> */}
    </div>
  );
}
