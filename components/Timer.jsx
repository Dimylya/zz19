import { useEffect, useState } from "react";

function Timer (){

    const [time, setTime] = useState(0);
    const [isActive, setIsActive] = useState(false);

    useEffect(()=>{
        const timer = setInterval(()=>{
            if(isActive){
                if(time !== 0){
                    setTime(time - 1);
                }else{
                    setIsActive(!isActive)
                }
            }
        },1000)
        return ()=>clearInterval(timer);
    },[time, isActive])

    return (
        <>
            <input type="text" onInput={(e)=>{setTime(e.target.value)}} placeholder="Введите время для обратного отсчёта" />
            <p>Осталось времени {time} секунд</p>
            <br />
            <button onClick={()=>{setIsActive(!isActive)}} > {isActive & time!==0 ? 'Стоп' : 'Старт'} </button>
        
        </>
    )
}

export default Timer;