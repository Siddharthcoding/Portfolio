import { Fragment } from 'react'

export default function TitleWords({children}) {
  return children.split(' ').map((word, index) =>
    <Fragment key={index}>
      {index > 0 && ' '}
      <span className="title-word" style={{'--order':index}}>{word}</span>
    </Fragment>
  )
}
