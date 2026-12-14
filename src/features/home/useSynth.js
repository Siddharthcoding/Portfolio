import {useCallback, useEffect, useRef, useState} from 'react'

const pitches = [48, 55, 60, 62, 63, 67, 70, 72]
export function useSynth() {
  const context = useRef(null)
  const [sound,setSound] = useState(false)
  const [message,setMessage] = useState('')
  const play = useCallback(index => {
    const audio = context.current
    if (!audio || audio.state !== 'running') return
    const now = audio.currentTime
    const frequency = 440 * 2 ** ((pitches[index] - 69)/12)
    for (const [ratio,volume,decay] of [[1,.102,1.25],[2.002,.05,.6],[3,.017,.26],[4,.011,.09]]) {
      const wave = audio.createOscillator(), level = audio.createGain()
      wave.frequency.value = frequency * ratio
      level.gain.setValueAtTime(0,now)
      level.gain.linearRampToValueAtTime(volume,now+.012)
      level.gain.exponentialRampToValueAtTime(.0001,now+decay)
      wave.connect(level).connect(audio.destination)
      wave.start(now)
      wave.stop(now+decay)
    }
  },[])
  async function toggle(index) {
    try {
      if (sound) {
        await context.current.suspend()
        setSound(false)
      } else {
        context.current ??= new (window.AudioContext || window.webkitAudioContext)()
        await context.current.resume()
        setSound(true)
        if (index !== null) play(index)
        return true
      }
    } catch { setMessage('Audio unavailable') }
  }
  useEffect(()=>()=>{context.current?.close()},[])
  return { play,sound,toggle,message }
}
