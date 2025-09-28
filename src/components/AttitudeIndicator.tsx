import { lerp, unlerp } from '../util';
import './AttitudeIndicator.css'

interface AttitudeIndicatorProps {
  level: number;
}

export default function AttitudeIndicator({level}: AttitudeIndicatorProps) {
  let normalised = unlerp(level, -100, 100);
  let percent = lerp(normalised, 0, 100);

  return <div className='adi-container'>
    <div className='adi-fill' style={{height: `${percent}%`}}></div>
    <div className='adi-hud'></div>
  </div>;
}
