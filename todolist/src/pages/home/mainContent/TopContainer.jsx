import { useState } from 'react';
import { Cardboard } from '../../../assets/svg';
import { threeWordQuotes } from './Data';
import { fiveWordQuotes } from './Data';
import { sevenWordQuotes } from './Data';
import dayjs from 'dayjs'
export function TopContainer() {
  const today = dayjs();
  const [threeWordQuote] = useState(() => threeWordQuotes[Math.round(Math.random() * threeWordQuotes.length)]);
  const [fiveWordQuote] = useState(() => fiveWordQuotes[Math.round(Math.random() * fiveWordQuotes.length)]);
  const [sevenWordQuote] = useState(() => sevenWordQuotes[Math.round(Math.random() * sevenWordQuotes.length)]);
  return (
    <>
      <div className='top-section'>
        <span className='fw-bold'>Today</span>
        <span className='date'><i className="bi bi-calendar-check"></i>{today.format('dddd,MMMM D')}</span>
      </div>
      <div className='motivation-container'>
        <div>
          <div className='top-text'><i className='bi bi-star'></i>{fiveWordQuote.toUpperCase()}</div>
          <div className='middle-text'>{threeWordQuote}</div>
          <div className='bottom-text'>{sevenWordQuote}</div>
        </div>
        <Cardboard />
      </div>
    </>
  )
}