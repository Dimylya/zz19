import { useEffect, useState } from "react";

function Search (){

    const [text, setText] = useState('');

    useEffect(()=>{
        const nouns = 'аоэеиыуёюяaeiou';
        let result = [];
        for(let i = 0; i<text.length; i+=1){
            for(let j = 0; j<nouns.length; j+=1){
                if(text[i].toLowerCase() === nouns[j]){
                    result.push(text[i]);
                }
            }
            setText(result.join(''))
        }
    },[text])

    return(
        <>
            <input type="text" onInput={(e)=>{setText(e.target.value)}} />
            <br />
            <p> {text} </p>
        </>
    )
}

export default Search;