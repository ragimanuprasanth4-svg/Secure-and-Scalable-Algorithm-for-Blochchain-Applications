// blockchain.js

class Block {
    constructor(index, timestamp, transactions, previousHash = "") {
        this.index = index;
        this.timestamp = timestamp;
        this.transactions = transactions;
        this.previousHash = previousHash;
        this.nonce = 0;
        this.hash = this.calculateHash();
    }

    calculateHash() {
        return CryptoJS.SHA256(
            this.index +
            this.timestamp +
            JSON.stringify(this.transactions) +
            this.previousHash +
            this.nonce
        ).toString();
    }

    mine(difficulty) {
        while (!this.hash.startsWith("0".repeat(difficulty))) {
            this.nonce++;
            this.hash = this.calculateHash();
        }
    }
}

class Blockchain {
    constructor() {
        this.chain = [];
        this.pending = [];
        this.difficulty = 1; // 🔥 keep LOW to avoid freeze
    }

    createGenesisBlock() {
        return new Block(0, Date.now(), "Genesis", "0");
    }

    init() {
        if (this.chain.length === 0) {
            this.chain.push(this.createGenesisBlock());
        }
    }

    getLatestBlock() {
        return this.chain[this.chain.length - 1];
    }

    addTransaction(tx) {
        this.pending.push(tx);
    }

    mineBlock() {
        if (this.pending.length === 0) return null;

        const block = new Block(
            this.chain.length,
            Date.now(),
            this.pending,
            this.getLatestBlock().hash
        );

        block.mine(this.difficulty);

        this.chain.push(block);
        this.pending = [];

        return block;
    }

    isValid() {
        for (let i = 1; i < this.chain.length; i++) {
            const curr = this.chain[i];
            const prev = this.chain[i - 1];

            if (curr.hash !== curr.calculateHash()) return false;
            if (curr.previousHash !== prev.hash) return false;
        }
        return true;
    }
}

const blockchain = new Blockchain();