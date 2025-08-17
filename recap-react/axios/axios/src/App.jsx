import axios from 'axios'
import './App.css'
import { useEffect, useState } from 'react';
import Phone from './Phone';
function App() {
  const [data, setData] = useState([]);
  useEffect(() => {
    axios("https://jsonplaceholder.typicode.com/users")
    .then(d => setData(d.data));
  }, [])
  console.log(data);
  return (
    <div className='grid grid-cols-3'>
      {
        data.map(d => <Phone key={d.id} d={d} />)
      }
    </div>
  )
}

export default App
