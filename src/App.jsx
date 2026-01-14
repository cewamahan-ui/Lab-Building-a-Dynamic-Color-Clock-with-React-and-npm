import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import './App.css';

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="clock-container">
      <h1>Dynamic Color Clock</h1>
      <div className="clock">
        <p className="date">{format(currentTime, "EEEE, MMMM do, yyyy")}</p>
        <p className="time">{format(currentTime, "h:mm:ss a")}</p>
      </div>
    </div>
  );
}

export default App;