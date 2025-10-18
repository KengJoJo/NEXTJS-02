'use client'
import { useState } from "react";
import Image from "next/image"; 
import Header from "./components/Header";



function Counter() {
  const [count, setCount] = useState(0)
  return (
    <div>
      0
      <button type="button" onClick={() => setCount(count+1)}>Increse</button>
      <button type="button">Decrese</button>
      <button type="button">Reset</button>
    </div>
  );
}


export default function Home() {
  return (
    <div>
      <Header />
      <Counter initCount={'10'} />
      <Counter initCount={-10} />
      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <footer>
      <h1>This is the Footer</h1>
    </footer>
  );
}

// function Counter() { ...
// }