import { useState } from 'react'

export default function Card({ data }) {


    const [selectedId, setSelectedId] = useState(1); // variabile di stato

    return (
        <>
            {data.map((language) => (
                <div className="card" key={language.id}>

                    <button onClick={() => setSelectedId(language.id)} className={selectedId === language.id ? "active" : ""}>
                        {language.title}
                    </button>

                    {selectedId === language.id && (<div className="card-text">{language.description}</div>)}
                </div>
            ))}
        </>

    )
}