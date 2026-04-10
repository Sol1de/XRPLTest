import { Client } from 'xrpl'
import logger from '#logger'
import env from '#env'

class XRPLClient {

    private _client: Client

    constructor() {
        this._client = new Client(env.SERVER_URL)
    }

    public async init() {
        try {
            await this._client.connect()
            logger.info('Connected to XRPL server')
        } catch (error) {
            logger.error(`Failed to connect to XRPL server: ${error}`)
            throw new Error(`Failed to connect to XRPL server: ${error}`)
        }
        return this
    }

    // Getters
    get client() {
        return this._client
    }
}

export default new XRPLClient()
