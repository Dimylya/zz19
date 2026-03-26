import { useState } from "react"

function Toogle (){

    const [toogle, setToogle] = useState(0);

    return(
        <>
            <label htmlFor="">Текущие состояние: {toogle === 1 ? 'Включено' : 'Выключено'} </label>
            <input type="range" value={toogle} onInput={(e)=> setToogle(e.target.value)} max={1} min={0} step={1} />
            <br />
            <button onClick={()=> toogle === 1 ? setToogle(0) : setToogle(1)}>Переключить</button>
        </>

    )
}

export default Toogle;