import { useState } from 'react'
import data from './data/languages'

function App() {
  return (
    <>
      <header>
        <h1>Learn Web development</h1>
      </header>
      <hr />


      {data.map((language) => {
        const [descriptionIsVisible, setDescriptionIsVisible] = useState(false);
        const toggleDescription = () => setDescriptionIsVisible(!descriptionIsVisible)

        return (
          <div className="card" key={language.id}>
            <button onClick={toggleDescription} className={descriptionIsVisible ? "active" : ""}>{language.title}</button>

            {descriptionIsVisible === true && (
              <div className="card-text">{language.description}</div>)}
          </div>
        )
      })}
    </>
  )
}

export default App
