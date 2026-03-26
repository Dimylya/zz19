import { useEffect, useState } from "react";



function Time (){

    const [time, setTime] = useState();
    const [isStop, setIsStop] = useState(true);
    

    useEffect(()=>{
        let Time = setInterval(()=>{
            if(isStop){
                let date = new Date();
                setTime(`${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`)
            }
        },1000)
        
        return ()=> clearInterval(Time)

        
        
    },[time, isStop])

    return (
        <>
        <p> Сейчас: {time} </p>
        <button onClick={()=>{setIsStop(!isStop)}} > {isStop ? 'Остановить' : 'Продолжить'} </button>
        </>
    )
}

export default Time;