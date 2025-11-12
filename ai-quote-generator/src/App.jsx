
import './App.css'
import Header from './Header.jsx'
import QuoteBox from './QuoteBox.jsx' 
import { useState } from 'react'


function App() {

  const [quote,setQuote] = useState("Your limitation-its only your imagination.");


  const quotes = [
    "Push yourself , because no one else is going to do it for you",
    "Great things never come from comfort zones",
    "Dream it.Wish it . Do it.",
    "Success doesn't just find you.You have to go out and get it"

  ];


  function handleNewQuote(){
    const randomIndex = Math.floor(Math.random()*quotes.length);
    setQuote(quotes[randomIndex]);
  }

  return (
    <>
    <div className='App'>
      <Header/>
      <QuoteBox text={quote}/>
      <button className='quote-btn' onClick={handleNewQuote}>New Quote</button>
    </div>
    </>
  );
}

export default App
