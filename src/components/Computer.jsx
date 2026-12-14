import { channels } from '../data/channels'
import Icon from './Icon'

// The monitor previews the destination of each pad. All artwork shares a 128-unit grid.
export default function Computer({index=0,eyesRef}) {
  return <svg className="computer" viewBox="0 0 128 112" shapeRendering="crispEdges" aria-hidden="true">
    <path fill="#050606" d="M4 93h15V81h94v9h10v7h-14v7H67v3H26v-5H4z"/>
    <g stroke="#a96640" fill="none" strokeWidth="2">
      <path d="M90 74h19v-4h8v4h4v9h-4v4h-11v6"/>
      <path d="M41 80H19v4H9v5h13v6"/>
    </g>
    <path fill="#714431" d="M28 16h6V9h6V6h59v4h4v57h-4v8h-8v6H28z"/>
    <path fill="#efa568" d="M28 16h6v-4h6V8h58v2h3v3H89v4H28z"/>
    <path fill="#ac603a" d="M88 16h6v-3h7v54h-4v6h-4v6h-5z"/>
    <path fill="#4f3329" d="M92 23h2v20h-2zm4-2h2v20h-2zm-4 44h2v8h-2zm4-3h2v8h-2z"/>
    <path fill="#efa770" d="M25 18h3v-3h59v3h3v59h-3v4H28v-3h-3z"/>
    <path fill="#ffdda2" d="M25 18h3v-3h59v3H29v57h-4z"/>
    <path fill="#d9864b" d="M28 74h59V18h3v59h-3v4H28z"/>
    <path fill="#a35631" d="M31 24h2v-2h48v2h2v36h-2v3H33v-3h-2z"/>
    <path fill="#ffcb8b" d="M31 60h52v3H31z"/>
    <path fill="#1d1a19" d="M34 26h2v-2h42v2h2v31h-2v3H36v-3h-2z"/>
    <path fill="#272421" d="M36 28h2v-2h37v2h3v26h-3v2H38v-2h-2z"/>
    <path fill="#554032" d="M38 29h13v1H39v5h-1z"/>
    <g className="phosphor" fill="#ff763a" color="#ff763a">
      {index ? <g key={index} transform="translate(46 30)" shapeRendering="geometricPrecision"><Icon name={channels[index][2]} size={23}/></g> :
      <><path ref={eyesRef} className="eyes" d="M46 34h4v8h-4zm18 0h4v8h-4z"/><path d="M47 46h3v3h14v-3h3v3h-3v3H50v-3h-3z"/></>}
    </g>
    <path fill="#352823" d="M59 67h22v2H59zm17 4h4v2h-4zM33 66h7v6h-7z"/>
    <path fill="#ff4d0c" d="M34 67h5v4h-5z"/>
    <path fill="#885034" d="M32 81h51v4H32z"/>
    <path fill="#e49b60" d="M28 84h55v4h3v4h3v4h2v5H18v-5h3v-4h3v-4h4z"/>
    <path fill="#ffd595" d="M28 84h55v4h3v4h3v4H21v-4h3v-4h4z"/>
    <g fill="#6c422e">{Array.from({length:3},(_,y)=>Array.from({length:11},(_,x)=>
      <rect key={x} x={30+x*4.7-y*2} y={86+y*3.4} width="3.7" height="2.3" fill={x>8&&y===2?'#fa4b14':undefined}/>))}</g>
    <path fill="#764431" d="M19 99h71v3H19zm19-3h30v2H38z"/>
    <path fill="#dd945e" d="M98 94h3v-3h10v3h3v6h-3v2H99v-2h-2z"/>
    <path fill="#ffd69a" d="M100 94h3v-2h6v2h3v4h-12z"/>
    <path stroke="#704431" d="M106 92v4"/>
    <path fill="#eb4e11" d="M6 69h17v15H8v-2H6zM2 72h5v2H4v5h3v2H2z"/>
    <path fill="#ff9758" d="M6 69h17v2H6zm2 3h3v9H8z"/>
    <path stroke="#fbab7b" strokeWidth="1.5" fill="none" className="steam" d="M12 65v-5h-2v-4h2v-4m6 11v-4h-2v-4h2"/>
    <path fill="#ff772f" d="M110 49h12v2h-12zm5-5h2v12h-2zM8 31h8v2H8zm3-3h2v8h-2z"/>
  </svg>
}
