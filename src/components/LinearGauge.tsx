import { MouseEvent } from 'react';
import { clamp, lerp, unlerp } from '../util'
import './LinearGauge.css'

interface AltitudeProps {
  level: number,
  setLevel: (level: number) => void,
  min: number,
  max: number,
}

export default function LinearGauge({level, setLevel, min, max}: AltitudeProps) {
  level = clamp(level, min, max);  

  const normalised = unlerp(level, min, max);
  const percent = normalised * 100;

  // TODO: abstraction
  function onMouseDown(e: MouseEvent) {
    e.preventDefault();

    const startY = e.clientY;
    const gaugeFillElement = (e.currentTarget as HTMLElement).querySelector<HTMLElement>('.gauge-fill');
    const fullHeight = e.currentTarget.clientHeight;

    if (gaugeFillElement === null) {
      throw TypeError(`${e.currentTarget} is not a gauge track`);
    }

    const startCssHeight = parseFloat(gaugeFillElement.style.height); // Assume this is always a percent

    const oldTransition = gaugeFillElement.style.transition;
    gaugeFillElement.style.transition = 'height 0s linear';

    document.onmouseup = () => {
      gaugeFillElement.style.transition = oldTransition;
      const percent = parseFloat(gaugeFillElement.style.height);
      const newLevel = lerp(percent / 100, min, max);

      setLevel(newLevel);

      document.onmousemove = null;
      document.onmouseup = null;
    };

    document.onmousemove = (e) => {
      const dY = startY - e.clientY; // this is reversed because +Y is down
      const normalised = dY / fullHeight;
      const percent = clamp(startCssHeight + normalised * 100, 0, 100);

      gaugeFillElement.style.height = `${percent}%`;
    };
  }
  

  return <div className='gauge-container'>
    <div className='gauge-track' onMouseDown={onMouseDown}> {/* TODO: onscroll */}
      <div className='gauge-fill' style={{height: `${percent}%`}}></div>
      <div className='ruler'></div>
    </div>
  </div>;
}
