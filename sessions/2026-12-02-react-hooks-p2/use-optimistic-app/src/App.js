import './App.css';
import {useOptimistic, startTransition} from 'react';

function LikeablePost({likeCount}){
    const [optimisticLikeCount, setOptimisticLikeCount] = useOptimistic(likeCount);

    function mockHandleLikeAction() {
      setTimeout(5000);
      return (Math.random() >= 0.5);
    }

    function handleClick() {
      startTransition(async () => {
        setOptimisticLikeCount(optimisticLikeCount + 1);

        const res = await mockHandleLikeAction();

        
      })
    }

    return (
      <>
        <h1>useOptimistic exercise</h1>
        <button onClick={handleClick}>Like</button>
        <p>{likeCount}</p>
      </>
    );
}


function App() {
  return (
    <div className="App">
      <LikeablePost likeCount={10}/>
    </div>
  );
}

export default App;
