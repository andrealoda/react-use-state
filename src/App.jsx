
import data from './data/languages'
import Card from './components/Card'

function App() {

  return (
    <>
      <header>
        <h1>Learn Web development</h1>
      </header>
      <hr />
      <main>
        <div className="wrapper glass-card" >
          <Card data={data} />
        </div>
      </main>
    </>
  )
}

export default App


/*

{*.map( ()=>(
  


  ))}
  
  <div className="card">
  
  
  
  
  </div>
  
  
  
  
  
  
  
  */

