import { createActivityServer } from './activity-service.js'

const port = Number(process.env.PORT || 3001)
const server = createActivityServer(process.env.PORTFOLIO_ORIGIN)
server.listen(port, '0.0.0.0', () => {
  console.log(`Activity API listening on port ${server.address().port}`)
})
