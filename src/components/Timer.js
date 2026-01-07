import React,{useState,useEffect} from 'react'

function Timer() {
    //To store seconds
    const [time, setTime] = useState(0);
    //To check whether the timer is running
    const [isRunning, setIsRunning] = useState(false);
    //useEffect runs when isRunning is true
    useEffect(()=>{
        let timer;
        if(isRunning){
            timer=setInterval(()=>{
                setTime(prevtime=>prevtime+1)
            },1000);
        }
        return ()=>clearInterval(timer);
    },[isRunning]
)
  return (
    <div>
        <h2>Timer Application</h2>
        <p>0 Seconds</p>
        <button onClick={()=>{setIsRunning(true)}}>Start</button>
        <button onClick={()=>{setIsRunning(false)}}>Stop</button>
        <button onClick={()=>{setTime(0)}}>Reset</button>
    </div>
  )
}

export default Timer