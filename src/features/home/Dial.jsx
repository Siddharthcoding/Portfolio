import { useRef } from 'react'
import Icon from '../../components/Icon'
import { channels } from '../../data/channels'

const last = channels.length - 1
const halfArc = 133
const step = 2 * halfArc / last

export default function Dial({index,choose}) {
  const drag = useRef(null)
  const angle = index*step - halfArc
  function move(event) {
    if (!drag.current) return
    const {x,y}=drag.current
    const dx=event.clientX-x, dy=event.clientY-y
    if (Math.hypot(dx,dy)<9) return
    const degrees = Math.atan2(dx,-dy)*180/Math.PI
    if (Math.abs(degrees)>158) return
    const value = Math.min(last,Math.max(0,Math.round((degrees+halfArc)/step)))
    if (drag.current.value !== value) {
      drag.current.value=value
      choose(value)
    }
  }
  function start(event) {
    if (event.button!==0) return
    const rect=event.currentTarget.getBoundingClientRect()
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current={x:rect.left+rect.width/2,y:rect.top+rect.height/2,value:index}
    move(event)
  }
  return <div className="dial-box">
    <div className="knob" role="slider" tabIndex={0} aria-label="Select channel" aria-valuemin={1}
      aria-valuemax={channels.length} aria-valuenow={index+1} aria-valuetext={channels[index][1]}
      onPointerDown={start} onPointerMove={move} onLostPointerCapture={()=>{drag.current=null}}
      onKeyDown={e=>{
        if (!['ArrowRight','ArrowUp','ArrowDown','ArrowLeft'].includes(e.key)) return
        e.stopPropagation()
        e.preventDefault()
        choose(index+(['ArrowUp','ArrowRight'].includes(e.key)?1:-1))
      }}>
      <svg className="scale" aria-hidden="true" viewBox="0 0 240 240">
        {Array.from({length:last*10+1},(_,i)=>
          <path key={i} d={i%10 ? 'M120 7v6':'M120 4v13'} strokeWidth={i%10?1.35:3}
            stroke={i<=index*10?'#f55219':'#393934'} transform={'rotate('+(-halfArc+i*step/10)+' 120 120)'}/>)}
      </svg>
      <div className="puck"><div className="knurl" style={{rotate:angle+'deg'}}/>
        <div className="dial-face"/><i style={{rotate:angle+'deg'}}/></div>
      <span className="dial-caption" aria-hidden="true">Channel</span>
    </div>
    <div className="arrows">
      {[-1,1].map(delta=><button key={delta} type="button" aria-label={delta<0?'Previous channel':'Next channel'} onClick={()=>choose(index+delta)}>
        <Icon name={delta<0?'prev':'next'} size={19}/></button>)}
    </div>
  </div>
}
