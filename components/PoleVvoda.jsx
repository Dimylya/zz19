import { useEffect, useState } from "react";

function PoleVvoda (){

    const [stroka, setStroka] = useState('');
    useEffect(()=>{
        let timer = setTimeout(() => {
            console.log(stroka[stroka.length-1]);
        }, 1000);

        return ()=> clearTimeout(timer);
    },[stroka])


    return(
        <>
            <input type="text" onInput={(e)=>{setStroka(e.target.value)}}/>
            
        </>
    )
}

export default PoleVvoda;