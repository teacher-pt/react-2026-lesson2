// rfc+tab תבנית של קומפוננטה
import React, { useState } from 'react';

// props במקום לקבל את כל האוביקט בשם
// props destructuring פירוק של אוביקט הפרופס למשתנים בודדים
// בתוך צומדיים נכתוב את שמות התכונות שרוצים לשלוח
// אם רוצים להוסיף ערך דיפולטיבי נעשה השמה בכותרת הפונקציה
export default function Message({ message = '...' }) {
    // state - מצב
    // משתנים שמשפיעים על התצוגה
    // בכל שינוי של המשתנה
    // התצוגה תתרנדר מחדש
    // return יתבצע שוב

    // useState מחזיר מערך עם 2 איברים
    // הראשון הוא ערך המשתנה
    // השני פונקצית שינוי
    // ניתן לעדכן את הערך של המשתנה רק ע"י הפונקציה
    const [color, setColor] = useState('darkblue');

    // זהה לשורה שלעיל
    // const x = useState();
    // const color = x[0]
    // const setColor = x[1]

    // לא כך יוצרים משתנה שמשפיע על התצוגה
    // let color = 'darkblue';

    const [back, setBack] = useState('lightblue');

    const changeColor = () => {
        // color = 'red';
        setColor('red');
        // alert(color);
    };

    const changeBackColor = () => {
        // עדכוני סטייט מתבצעים במקביל בצורה אסינכרונית
        // לכן לא ניתן להסתמך על הערך המעודכן של הסטייט ע"י שימוש בשמו
        //    if (back === 'lightblue') {
        //     setBack('lightgreen');
        //    } else {
        //     setBack('lightblue');
        //    }

        // כדי להסתמך על הערך הקודם
        // useState-יש לשלוח פונקציה ל
        // הפונקציה מקבלת את הסטייט הקודם המעודכן
        // וכך אפשר לשאול עליו
        setBack(prevBack => prevBack === 'lightblue' ? 'lightgreen': 'lightblue');
    };

    return (<>
        <div style={{ color, background: back }}>{message}</div>
        {/* <button onClick={changeColor}>change color</button>
        <button onClick={changeBackColor}>change back color</button> */}
        {/* <div style={{ color: color }}>{message}</div> */}
    </>)
}
