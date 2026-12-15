import { Cardboard } from '../../../assets/svg';
import { threeWordQuotes } from './Data';
import { fiveWordQuotes } from './Data';
import { sevenWordQuotes } from './Data';
import dayjs from 'dayjs'

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];
const fiveWordQuote = pickRandom(fiveWordQuotes).toUpperCase();
const threeWordQuote = pickRandom(threeWordQuotes);
const sevenWordQuote = pickRandom(sevenWordQuotes);

export function TopContainer() {
  const today = dayjs();
  return (
    <>
      <div className='top-section'>
        <span className='fw-bold'>Today</span>
        <span className='date'><i className="bi bi-calendar-check"></i>{today.format('dddd,MMMM D')}</span>
      </div>
      <div className='motivation-container'>
        <div className=''>
          <div className='top-text'><i className='bi bi-star'></i>{fiveWordQuote}</div>
          <div className='middle-text'>{threeWordQuote}</div>
          <div className='bottom-text'>{sevenWordQuote}</div>
        </div>
        <Cardboard />
      </div>
    </>
  )
}