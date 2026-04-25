// app.js

document.addEventListener("DOMContentLoaded", () => {

    load();

    updateDashboard();
    renderTransactions();
    renderBlocks();
    showStatus();
    const resetBtn = document.getElementById("resetBtn");

if (resetBtn) {
    resetBtn.onclick = () => {

        const confirmReset = confirm("Are you sure you want to reset the blockchain?");

        if (!confirmReset) return;

        localStorage.clear();
        location.reload();
    };
}

    // ADD TRANSACTION
    const addBtn = document.getElementById("addTxBtn");

    if (addBtn) {
        addBtn.onclick = () => {

            const senderInput = document.getElementById("sender");
            const receiverInput = document.getElementById("receiver");
            const amountInput = document.getElementById("amount");

            const sender = senderInput.value;
            const receiver = receiverInput.value;
            const amount = amountInput.value;

            if (!sender || !receiver || !amount) {
                alert("Fill all fields");
                return;
            }

            blockchain.addTransaction({ sender, receiver, amount });

            save();
            renderTransactions();
            updateDashboard();

            senderInput.value = "";
            receiverInput.value = "";
            amountInput.value = "";
        };
    }

    // MINE BLOCK
    const mineBtn = document.getElementById("mineBtn");

    if (mineBtn) {
        mineBtn.onclick = () => {

            mineBtn.innerText = "⛏ Mining...";
            mineBtn.disabled = true;

            setTimeout(() => {

                const block = blockchain.mineBlock();

                if (!block) {
                    alert("No transactions to mine");
                    mineBtn.innerText = "⛏ Mine Block";
                    mineBtn.disabled = false;
                    return;
                }

                save();
                renderBlocks();
                renderTransactions();
                updateDashboard();
                showStatus();

                mineBtn.innerText = "⛏ Mine Block";
                mineBtn.disabled = false;

            }, 300);
        };
    }

});