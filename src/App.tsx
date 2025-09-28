import { useState } from 'react'
import './App.css'
import LinearGauge from './components/LinearGauge'
import Compass from './components/Compass'
import AttitudeIndicator from './components/AttitudeIndicator'
import NumberInput from './components/TextInput'

enum DisplayMode {
  Visual,
  Text,
}

function sendFormData(altitude: number, heading: number, attitude: number) {
  fetch('/api/post_data?' + new URLSearchParams({
      altitude: altitude.toString(),
      heading: heading.toString(),
      attitude: attitude.toString(),
  }).toString(), {
    method: 'POST',
  });
}

// Altitude --- vertical distance from sea level
//   0–3000 what the hell kinda units could this be??

// HSI: Horizontal Situation Indicator --- Compass basically /shrug
//   0–360°

// ADI: Attitude Direction Indicator --- visually displays the horizon line up/down
//   -100–100% I suppose?
function App() {
  const [altitude, setAltitude] = useState(0);
  const [heading, setHeading] = useState(0);
  const [attitude, setAttitude] = useState(0);

  const [mode, setMode] = useState(DisplayMode.Visual);

  return <>
    <h1>Flight Indicators</h1>
    <div className='row' style={{marginBottom: "150px"}}>
      <button onClick={() => setMode(DisplayMode.Text)}>text</button>
      <button onClick={() => setMode(DisplayMode.Visual)}>visual</button>
      <button onClick={() => sendFormData(altitude, heading, attitude)}>send</button>
    </div>
    <div className='row' style={{marginBottom: "80px", display: mode == DisplayMode.Visual ? undefined : 'none'}} >
      {/* Altitude meter */}
      <LinearGauge level={altitude} setLevel={x => setAltitude(Math.round(x))} min={0} max={3000} />

      {/* Horizontal Situation Indicator */}
      <Compass headingDegrees={heading} />

      <AttitudeIndicator level={attitude} />
    </div>
    <div className='row' style={{height: "320px", marginBottom: "80px", display: mode == DisplayMode.Text ? undefined : 'none'}}>
      <NumberInput label="Altitude" value={altitude} setValue={setAltitude} min={0} max={3000} />
      <NumberInput label="Horizontal Situation Indicator" value={heading} setValue={(h) => setHeading((h % 360 + 360) % 360)} />
      <NumberInput label="Attitude Direction Indicator" value={attitude} setValue={setAttitude} min={-100} max={100} />
    </div>
  </>;
}

export default App
