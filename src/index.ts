import logger from '#logger'
import XRPLClient from '#clients/xrpl'
import WalletService from '#services/wallet'

try {
    await XRPLClient.init()
    await WalletService.init(XRPLClient.client)
} catch (error) {
    logger.error(`Startup failed: ${error}`)
    process.exit(1)
}
