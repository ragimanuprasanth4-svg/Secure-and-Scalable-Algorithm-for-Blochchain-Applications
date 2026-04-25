// ui.js

function renderTransactions() {
    const list = document.querySelector(".tx-list");
    if (!list) return;

    list.innerHTML = "";

    blockchain.pending.forEach(tx => {
        const li = document.createElement("li");
        li.textContent = `${tx.sender} → ${tx.receiver} : ${tx.amount}`;
        list.appendChild(li);
    });
}

// 🔥 HELPER: CHECK IF BLOCK IS TAMPERED
function isBlockBroken(block, prevBlock) {
    const recalculatedHash = CryptoJS.SHA256(
        block.index +
        block.timestamp +
        JSON.stringify(block.transactions) +
        block.previousHash +
        block.nonce
    ).toString();

    if (block.hash !== recalculatedHash) return true;
    if (prevBlock && block.previousHash !== prevBlock.hash) return true;

    return false;
}

function renderBlocks() {
    const container = document.querySelector(".blocks-container");
    if (!container) return;

    container.innerHTML = "";

    blockchain.chain.forEach((block, i) => {

        const prevBlock = i > 0 ? blockchain.chain[i - 1] : null;
        const broken = isBlockBroken(block, prevBlock);

        const div = document.createElement("div");
        div.className = broken ? "block broken" : "block";

        let txHTML = "";

        if (block.transactions === "Genesis") {
            txHTML = "<li>Genesis Block</li>";
        } else {
            txHTML = block.transactions.map(tx =>
                `<li>${tx.sender} → ${tx.receiver} : ${tx.amount}</li>`
            ).join("");
        }

        div.innerHTML = `
            <p><strong>Block #${block.index}</strong></p>
            <p><b>Nonce:</b> ${block.nonce}</p>

            <p><b>Transactions:</b></p>
            <ul>${txHTML}</ul>

            <small><b>Hash:</b> ${block.hash.slice(0, 25)}...</small>
            <small><b>Prev:</b> ${block.previousHash.slice(0, 25)}...</small>

            ${block.index !== 0 ? 
            `<button onclick="tamperBlock(${block.index})" class="danger">Tamper</button>` 
            : ""}
        `;

        container.appendChild(div);
    });
}

function updateDashboard() {
    const b = document.getElementById("blockCount");
    const t = document.getElementById("txCount");

    if (b) b.textContent = blockchain.chain.length;
    if (t) t.textContent = blockchain.pending.length;
}

// 🔥 SMART STATUS (EXPLAINS ERROR)
function showStatus() {
    const el = document.getElementById("chainStatus");
    if (!el) return;

    for (let i = 1; i < blockchain.chain.length; i++) {

        const curr = blockchain.chain[i];
        const prev = blockchain.chain[i - 1];

        const recalculatedHash = CryptoJS.SHA256(
            curr.index +
            curr.timestamp +
            JSON.stringify(curr.transactions) +
            curr.previousHash +
            curr.nonce
        ).toString();

        if (curr.hash !== recalculatedHash) {
            el.textContent = `❌ Block ${i} data tampered`;
            el.style.color = "red";
            return;
        }

        if (curr.previousHash !== prev.hash) {
            el.textContent = `❌ Chain broken at block ${i}`;
            el.style.color = "red";
            return;
        }
    }

    el.textContent = "✔ Chain Valid";
    el.style.color = "lime";
}

// 🔥 TAMPER FUNCTION
function tamperBlock(index) {
    if (index === 0) {
        alert("Cannot tamper Genesis block");
        return;
    }

    blockchain.chain[index].transactions = "HACKED";

    renderBlocks();
    showStatus();
}