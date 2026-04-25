// storage.js

function save() {
    localStorage.setItem("blockchain_data", JSON.stringify({
        chain: blockchain.chain,
        pending: blockchain.pending
    }));
}

function load() {
    const data = JSON.parse(localStorage.getItem("blockchain_data"));

    if (data) {
        blockchain.chain = data.chain || [];
        blockchain.pending = data.pending || [];
    }

    blockchain.init();
}