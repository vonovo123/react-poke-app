import React, { useEffect, useRef, useState } from 'react'
import Modal from './components/Modal'
    
const modalWrapperStyle = {
        position:'relative',
        zIndex:1
    }

    const higherIndexWrapperStyle = {
        position:'relative',
        zIndex:2,
        backgroundColor:'blue',
        padding:'10px'
    }

const App = () => {

     // const [count,setCount] = useState(0);
  // const countRef= useRef(0);
  // const increaseRef = ()=>{
  //   countRef.current++;
  //   console.log("Ref  + : ", countRef.current)
  // }
  // const [value, setValue] = useState('');
  // const renderCountRef = useRef(0);

  // const increaseState = () => {
  //   setCount(count + 1);
  // }

  // const inputRef = useRef();
  // const handleClick = () => {
  //   inputRef.current.focus()
  // }

  //종속성 배열이 없으면 어떤 state가 변경되더라도 항상 useEffect가 실행

  // useEffect(() => {
  //   ++renderCountRef.current;
  // },[])
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div>
            <div style={modalWrapperStyle as React.CSSProperties} onClick={()=>console.log("clicked")}>
                <button onClick={() => setIsModalOpen(true)}>open modal</button>
                <Modal open={isModalOpen} onClose={()=>setIsModalOpen(false)}>
                    모달띄우기
                </Modal>
            </div>
            <div style={higherIndexWrapperStyle as React.CSSProperties}>Z-index 2</div>
        </div>
        // <div className="App">
    //   <header className='App-header'>
    //     <p>Ref {countRef.current}</p>
    //     <p>State {count}</p>
    //     <p>rendered {renderCountRef.current} times</p>
    //     <input onChange={(e)=>setValue(e.target.value)} value={value}/>
    //     <Child ref={inputRef}></Child>
    //     <div>
    //       <button onClick={increaseRef}>Ref +</button>
    //       <button onClick={increaseState}>State +</button>
    //       {/* <input ref={inputRef}/> */}
    //       <button onClick={handleClick}>click</button>
    //     </div>
    //   </header>
    // </div>
    )
}

export default App;