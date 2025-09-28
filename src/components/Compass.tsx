import { useEffect, useRef } from 'react';
import './Compass.css'
import { cssVar } from '../util';

interface CompassProps {
  headingDegrees: number,
}

export default function Compass({headingDegrees}: CompassProps) {
  // let heading = headingDegrees;

  const previous = useRef(0);

  const modDiff = headingDegrees%360 - previous.current%360;

  let heading: number;
  if (modDiff < -180)
    heading = previous.current + modDiff + 360;
  else if (modDiff > 180)
    heading = previous.current + modDiff - 360;
  else
    heading = previous.current + modDiff;


  useEffect( () => { previous.current = heading; });

  return <div className='compass' style={cssVar('--degrees', heading)}>
    {Array(20).fill(0).map((_, i) =>
      <div className='tick' style={cssVar('--i', i)} key={i} data-cardinal={i % 5 == 0 ? 'NESW'[i/5] : null}></div>)}
    <div className='arrow'></div>
  </div>;
}
