// Mock account data
const accounts = [
  {
    owner: "Haripriya",
    username: "hp",
    pin: 1111,
    currency: "INR",
    locale: "en-IN",
    movements: [5000, -1200, 3000, -500, 900],
  },
  {
    owner: "Arun",
    username: "ar",
    pin: 2222,
    currency: "USD",
    locale: "en-US",
    movements: [7000, -2000, 1500, -350],
  }
];

let currentAccount = null;

// DOM elements
const loginSection = document.getElementById("loginSection");
const dashboard = document.getElementById("dashboard");
const loginBtn = document.getElementById("loginBtn");
const loginMsg = document.getElementById("loginMsg");
const displayUser = document.getElementById("displayUser");
const balanceAmount = document.getElementById("balanceAmount");
const transactionList = document.getElementById("transactionList");
const logoutBtn = document.getElementById("logoutBtn");
const transferBtn = document.getElementById("transferBtn");
const transferMsg = document.getElementById("transferMsg");

// Format currency
function formatCurrency(value, acc) {
  return new Intl.NumberFormat(acc.locale, {
    style: "currency",
    currency: acc.currency
  }).format(value);
}

// Update UI
function updateUI(acc) {
  displayUser.textContent = acc.owner;
  calcBalance(acc);
  displayMovements(acc);
}

function calcBalance(acc) {
  acc.balance = acc.movements.reduce((a,b)=>a+b, 0);
  balanceAmount.textContent = formatCurrency(acc.balance, acc);
}

function displayMovements(acc) {
  transactionList.innerHTML = "";
  acc.movements.forEach((mov, i) => {
    const li = document.createElement("li");
    li.textContent = `${i+1}. ${mov > 0 ? "Deposit" : "Withdrawal"}: ${formatCurrency(mov, acc)}`;
    transactionList.appendChild(li);
  });
}

// Login
loginBtn.onclick = () => {
  const user = document.getElementById("loginUser").value;
  const pin = Number(document.getElementById("loginPin").value);

  currentAccount = accounts.find(acc => acc.username === user);

  if (currentAccount?.pin === pin) {
    loginSection.classList.add("hidden");
    dashboard.classList.remove("hidden");
    updateUI(currentAccount);
    loginMsg.textContent = "";
  } else {
    loginMsg.textContent = "Invalid username or PIN";
  }
};

// Transfer Money
transferBtn.onclick = () => {
  const to = document.getElementById("transferTo").value;
  const amount = Number(document.getElementById("transferAmount").value);

  const receiverAcc = accounts.find(acc => acc.username === to);

  if (!receiverAcc) {
    transferMsg.textContent = "User does not exist!";
    return;
  }
  if (amount <= 0 || amount > currentAccount.balance) {
    transferMsg.textContent = "Invalid amount!";
    return;
  }

  // Add movement
  currentAccount.movements.push(-amount);
  receiverAcc.movements.push(amount);

  updateUI(currentAccount);
  transferMsg.textContent = "Transfer successful!";
};

// Logout
logoutBtn.onclick = () => {
  currentAccount = null;
  dashboard.classList.add("hidden");
  loginSection.classList.remove("hidden");
};
