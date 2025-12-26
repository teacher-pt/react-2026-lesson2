import React from 'react'
import { useState } from 'react';
import Message from './Message';

export default function Zoo() {
    const [animals, setAnimals] = useState(['lion', 'cat', 'dog', 'cow']);

    const [name, setName] = useState('');
    const [tempName, setTempName] = useState('');

    const addAnimal = (ev) => {
        ev.preventDefault();
        setName(tempName);

        // צריך להוסיף למערך בסטייט

        // כך לא מעדכנים מערכים/אוביקטים
        // animals.push(tempName);
        // setAnimals(animals);

        // מעדכנים ע"י יצירת עותק למערך
        // 1. דרך ארוכה
        // const copy = animals.slice();
        // copy.push(tempName);
        // setAnimals(copy);

        // 2. דרך קצרה
        setAnimals([...animals, tempName]);
        setTempName('');
    };
    const changeName = (ev) => {
        setTempName(ev.target.value);
    };

    return (
        <div>
            <h1>Zoo</h1>
            <form onSubmit={addAnimal}>
                <input type="text" name="name" onChange={changeName} value={tempName} />
                <button>add</button>
            </form>
            <ul>
                {animals.map(animal => <li key={animal}>{animal}</li>)}
            </ul>
        </div>
    )
}
