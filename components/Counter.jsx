import { useEffect, useState } from "react"

function Counter (){

    const [count, setCount] = useState(0);

    useEffect(()=>{
        console.log(`Счётчик изменился: [${count}]`)
    },[count])
    

    return(
        <>
        <p> {count} </p>
        <br />
        <button onClick={()=> setCount(count+1)}>+</button>
        <button onClick={()=>setCount(count-1)} >-</button>
        </>
    )
}

export default Counter;
