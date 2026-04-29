import { useState } from 'react'

export default function Card({ data }) {


    const [selectedId, setSelectedId] = useState(1); // variabile di stato

    return (
        <>

            {data.map((language) => (
                <div className="card">
                    <div key={language.id}>
                        <button onClick={() => setSelectedId(language.id)} className={`glass-card ${selectedId === language.id ? "active" : ""}`}>
                            {language.title}
                        </button>

                    </div>
                </div>
            ))}

            {data.find((language) => language.id === selectedId) && (

                <div className="card-text">
                    {data.find((language) => language.id === selectedId).description}
                </div>
            )}
        </>

    )
}