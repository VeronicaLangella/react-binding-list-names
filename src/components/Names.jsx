import { useState } from 'react'

function Names() {
    const names = ["Maria", "Paolo", "Diego", "Davide", "Sara"];
    const [text, setText] = useState("")
    const filteredNames = names.filter(name => name.includes(text))
    return (
        <>
            <input type='text' className='form-control' onChange={(e) => setText(e.target.value)} />

            <ul className="list-group">
                {filteredNames.map(name => (
                    <li className="list-group-item">{name}</li>
                ))
                }

            </ul>
        </>

    )

}

export default Names;