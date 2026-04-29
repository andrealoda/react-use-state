import { useState } from 'react'
import data from './data/languages'

function App() {


  return (
    <>
      <header>
        <h1>Learn Web development</h1>
      </header>
      <hr />

      <div className="tab-header">
        {data.map((language) => (
          <button key={language.id}>{language.title}</button>
      // <div className="card">{language.description}</div>
        ))}
      </div>

    </>
  )
}

export default App
