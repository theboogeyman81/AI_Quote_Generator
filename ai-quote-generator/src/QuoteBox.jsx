import React from 'react';
import './QuoteBox.css';

function QuoteBox({ text }){
    return(
        <div className = "quote-box">
            <p className = "quote-text">"{text}"</p>
            <p className = "quote-author">- Unknown</p>
        </div>
    );
}

export default QuoteBox;