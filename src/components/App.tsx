import { useEffect, useState } from 'react';

import { formatTitle } from '@/lib/title.ts';
import logo from '@assets/react.svg';

const App = function () {
  const [title, setTitle] = useState('Hello');

  // Simplification of https://overreacted.io/making-setinterval-declarative-with-react-hooks/
  useEffect(() => {
    const intervalID = setInterval(() => {
      setTitle(formatTitle(Math.random()));
    }, 1000);
    return () => clearInterval(intervalID);
  }, []);

  useEffect(() => {
    document.title = `The title is ${title}`;
  }, [title]);

  return (
    <main className="flex h-screen flex-col items-center justify-center">
      <h1 className="text-center font-mono text-8xl font-bold text-pink-300 uppercase">
        {title}
      </h1>
      <img src={logo} alt="React logo" className="m-5 h-24 w-24 rounded-full" />
    </main>
  );
};

export default App;
