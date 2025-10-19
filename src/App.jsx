import React from 'react';
import Questionario from './components/questionario.jsx';

function App() {
  const nomeDoAmigo = "Heisenberg"; 
  
  return (

    <div className="App">
      <Questionario nomeAmigo={nomeDoAmigo} />
    </div>
  );
}



export default App;