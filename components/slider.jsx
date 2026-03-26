import { useEffect, useState } from "react";

function Slider (){
    const [isAuto, setIsAuto] = useState(false);
    const [index, setIndex] = useState(0);
    const [images, setImages] = useState(['https://img.freepik.com/free-photo/relaxed-feline-enjoying-its-time-box_91128-3936.jpg?semt=ais_hybrid','https://avatars.mds.yandex.net/i?id=abdff5035034a7fea3757985db4c094e5edf93ea-5905711-images-thumbs&n=13','https://avatars.mds.yandex.net/i?id=c5f3581a9ce8af58bbcf65807ed7f37e1d4396d6-5877774-images-thumbs&n=13']);
    useEffect(()=>{
        if(isAuto){
            
        }
    },[images])

    return (
        <>
            <div style={{width: '400 px', height: '300 px'}} className="">
                <img src= {images[index]} alt="" />
                </div>
            <button onClick={()=>{setIsAuto(!isAuto)}}> {isAuto ? 'Стоп' : 'Продолжить'} </button>
        </>
    )

}

export default Slider;