import { clamp } from '../util';
import './TextInput.css'

interface NumberInputProps {
  label: string,
  value: number,
  setValue: (value: number) => void,
  min?: number,
  max?: number,
}

export default function NumberInput({ label, value, setValue, min, max }: NumberInputProps) {
  
  return <div className='number-input'>
    <label>{label}</label>
    <input type='number' value={value} onInput={(e) => setValue(clamp(parseInt(e.currentTarget.value) || 0, min, max))} size={10} />
  </div>;
}
