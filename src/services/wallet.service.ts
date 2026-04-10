import { Client, Wallet } from 'xrpl'
import logger from '#logger'

class WalletService {
    private _wallet: Wallet
    private _balance: number = 0

    constructor() {
        this._wallet = Wallet.generate()
    }

    public async init(client: Client) {
        await this.fund(client)
        logger.info(`✓ Wallet initialised successfully`)
    }

    public async info(client: Client) {
        return JSON.stringify(await client.request({
            command: 'account_info',
            account: this._wallet.address,
            ledger_index: 'validated'
        }), null, 2)
    }

    public async fund(client: Client) {
        const { balance } = await client.fundWallet(this._wallet)
        this._balance = balance
        logger.info(`✓ Wallet funded — address: ${this._wallet.address}, balance: ${balance} XRP`)
    }

    // Getters
    get wallet() {
        return this._wallet
    }

    get address() {
        return this._wallet.address
    }

    get balance() {
        return this._balance
    }
}

export default new WalletService()
