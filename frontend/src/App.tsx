import { useState, useContext } from 'react'
import './App.css'
import Inputs from './components/Input/Inputs'
import Workspace from './components/workspace/workspace'
import Button from './components/Execute/button'
import TaskContext from './context/CreateContext'
function App() {
  const context = useContext(TaskContext);
  if (!context) {
    return;
  }
  const { Execution } = context;

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '1rem' }}>

      <div style={{ width: '100%', display: "flex", flexDirection: 'row', alignItems: 'center' }}>
        <div style={{ width: '20%', textAlign: 'center' }}>
          <Button />
        </div>
        <div style={{ width: '70%', textAlign: 'center' }}>
          <h1 style={{ fontStyle: 'italic', fontWeight: 'bold' }}>ChronoFlow</h1>
        </div>
      </div>
      {!Execution ?
        (<div className="app-container">
          <Workspace />
          <Inputs />
        </div>) : " "}
    </div>
  )
}

export default App
