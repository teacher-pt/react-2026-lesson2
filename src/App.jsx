import { useState } from 'react';
import './App.css'
import Message from './Message';
import Zoo from './Zoo';

function App() {
  // const msg = 'my message';
  // הערך תוך כדי הכתיבה
  const [tempContent, setTempContent] = useState(''); // hel
  // הערך בסיום הכתיבה בעת לחיצה על הכפתור
  const [content, setContent] = useState('my message');

  const handleSubmit = (ev) => {
    // למנוע אירוע דיפולטיבי של סבמיט
    // כלומר רענון הדף
    ev.preventDefault();

    setContent(tempContent);
  };

  const changeMsg = (ev) => {
    const input = ev.target;
    setTempContent(input.value);
    // כאשר משנים את הערך באינפוט
    // מבצע ריטרן מחדש ואז שולח את הערך המעודכן לבן
  }

  return (<>
    <form onSubmit={handleSubmit}>
      <input type="text" name='content' onChange={changeMsg} />
      <button>change msg</button>
    </form>
    <Message message={content} />
    <Message message={'length is: ' + content.length}></Message>
    {/* <Message /> */}
    <Zoo />
  </>);
}

export default App
