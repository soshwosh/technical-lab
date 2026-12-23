import './App.css';
import { useState, useOptimistic, startTransition } from 'react';

function LikeablePost(){
    const [likeCount, setLikeCount] = useState(10);
    const [serverStatus, setServerStatus] = useState("Not run yet");
    const [optimisticLikeCount, setOptimisticLikeCount] = useOptimistic(likeCount);

    function mockServerRequest(ms) {
      return new Promise(resolve => 
        setTimeout(() => resolve((Math.random() >= 0.5)), ms)
      );
    }

    function handleClick() {
      setServerStatus("running...")

      startTransition(async () => {
        setOptimisticLikeCount(current => current + 1); 
        const success = await mockServerRequest(3000);
        
        startTransition(async () => {
          if (success) {
            setLikeCount(current => current + 1)
            setServerStatus("success")
          } else {
            setServerStatus("failure")
          }
        })
      })
    }

    return (
      <>
        <h1>useOptimistic exercise</h1>
        <button onClick={handleClick}>Like</button>
        <p>Server Status: {serverStatus}</p>
        <p>Likes: {optimisticLikeCount}</p>
      </>
    );
}


function App() {
  return (
    <div className="App">
      <LikeablePost />
    </div>
  );
}

export default App;
