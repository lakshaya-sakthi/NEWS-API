import './App.css';
import {useState} from 'react'
import News from './components/News';
function App() {
  //Create a state to store the selected category
  const[category,setCategory]=useState("General");
  const styles={
    background: 'white',
    minHeight: '100vh'
  }
  const buttonStyle={
    margin: '5px',
    padding: '5px 15px',
    borderRadius: '5px',
    border: 'none',
    cursor: 'pointer',
    backgroundColor: 'black',
    color: 'white'
  }
  return (
    <div style={styles} className="App">
      <h1>News Application</h1>
      <button style={buttonStyle} onClick={()=>setCategory("General")}>General</button>
      <button style={buttonStyle} onClick={()=>setCategory("Technology")}>Technology</button>
      <button style={buttonStyle} onClick={()=>setCategory("Sports")}>Sports</button>
      <button style={buttonStyle} onClick={()=>setCategory("Health")}>Health</button>
      <button style={buttonStyle} onClick={()=>setCategory("Business")}>Business</button>
      <button style={buttonStyle} onClick={()=>setCategory("Science")}>Science</button>
      <News category={category}/>
    </div>
  );
}

export default App;
