import { Client } from 'xrpl'
import logger from '#logger'
import env from '#env'

class XRPLClient {

    private client: Client

    constructor() {
        this.client = new Client(env.SERVER_URL)
    }

    public async init() {
        try {
            await this.client.connect()
            logger.info('Connected to XRPL server')
        } catch (error) {
            logger.error(`Failed to connect to XRPL server: ${error}`)
            throw new Error(`Failed to connect to XRPL server: ${error}`)
        }
        return this
    }
}

export default await new XRPLClient()
