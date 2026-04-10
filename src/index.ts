import logger from '#logger'
import env from '#env'
import XRPLClient from '#clients/xrpl'

XRPLClient.init().then(client => {
    logger.info('XRPL Client initialized successfully!')
}).catch(error => {
    logger.error(`Failed to initialize XRPL Client: ${error}`)
})
