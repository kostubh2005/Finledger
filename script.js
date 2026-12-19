
// Initial wallet balance
let balance = 1000;


// Select HTML elements
const balanceElement = document.getElementById("wallet-balance");

const transferForm = document.getElementById("transfer-form");

const recipientInput = document.getElementById("recipient");

const amountInput = document.getElementById("amount");

const messageElement = document.getElementById("message");


// Update the displayed wallet balance
function updateBalance() {
    balanceElement.textContent =
        `₹${balance.toLocaleString("en-IN")}`;
}


// Display success or error message
function showMessage(message, type) {
    messageElement.textContent = message;

    messageElement.className = `message ${type}`;
}


// Handle form submission
function handleTransfer(event) {

    // Prevent default form submission
    event.preventDefault();


    // Read user inputs
    const recipient = recipientInput.value.trim();

    const amount = Number(amountInput.value);


    // Validate recipient
    if (recipient === "") {
        showMessage("Please enter a recipient name.", "error");
        return;
    }


    // Validate transaction amount
    if (!Number.isSafeInteger(amount) || amount <= 0) {
        showMessage("Please enter a valid amount.", "error");
        return;
    }


    // Check available balance
    if (amount > balance) {
        showMessage("Insufficient balance.", "error");
        return;
    }


    // Deduct the transaction amount
    balance -= amount;


    // Update balance on the webpage
    updateBalance();


    // Display success message
    showMessage(
        `₹${amount.toLocaleString("en-IN")} sent to ${recipient} successfully.`,
        "success"
    );


    // Clear form inputs
    transferForm.reset();


    // Debugging information
    console.log("Transaction successful");
    console.log("Recipient:", recipient);
    console.log("Amount:", amount);
    console.log("Remaining balance:", balance);
}


// Register the form submission event
transferForm.addEventListener("submit", handleTransfer);


// Display the initial balance
updateBalance();
