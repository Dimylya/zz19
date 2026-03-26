
import { useState } from "react"

function TextDisplay () {

    const [text, setText] = useState();

    return (
        <div className="">
            <input type="text" placeholder="Введите текст" onChange={(e)=> setText(e.target.value.replace(/ /g, '_'))}/>

            <p>Вы ввели: {text} </p>
        </div>


    )
}

export default TextDisplay;