// C:\Users\anand\CascadeProjects\hoober-app\app.js
// App state
const state = {
    currentUser: null,
    currentView: 'login', // 'login', 'register', 'home', 'book', 'payment', 'receipt'
    booking: null,
    receipt: null
};

// DOM Elements
const app = document.getElementById('app');

// Initialize the app
function init() {
    render();
}

// Render the app based on current state
function render() {
    app.innerHTML = '';
    
    switch (state.currentView) {
        case 'login':
            renderLogin();
            break;
        case 'register':
            renderRegister();
            break;
        case 'home':
            renderHome();
            break;
        case 'book':
            renderBookRide();
            break;
        case 'payment':
            renderPayment();
            break;
        case 'receipt':
            renderReceipt();
            break;
        default:
            renderLogin();
    }
}

// Render login view
function renderLogin() {
    const loginForm = document.createElement('div');
    loginForm.className = 'panel';
    loginForm.innerHTML = `
        <h2 class="title">Welcome to Hoober</h2>
        <form id="loginForm">
            <div>
                <label for="email">Email</label>
                <input type="email" id="email" class="input-field" required>
            </div>
            <div>
                <label for="password">Password</label>
                <input type="password" id="password" class="input-field" required>
            </div>
            <button type="submit" class="btn btn-primary">Login</button>
        </form>
        <p class="muted">Don't have an account? <a href="#" id="showRegister">Register here</a></p>
    `;
    app.appendChild(loginForm);

    // Add event listeners
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('showRegister').addEventListener('click', (e) => {
        e.preventDefault();
        state.currentView = 'register';
        render();
    });
}

// Render register view
function renderRegister() {
    const registerForm = document.createElement('div');
    registerForm.className = 'panel';
    registerForm.innerHTML = `
        <h2 class="title">Create Account</h2>
        <form id="registerForm">
            <div>
                <label for="regName">Full Name</label>
                <input type="text" id="regName" class="input-field" required>
            </div>
            <div>
                <label for="regEmail">Email</label>
                <input type="email" id="regEmail" class="input-field" required>
            </div>
            <div>
                <label for="regPhone">Phone</label>
                <input type="tel" id="regPhone" class="input-field" required>
            </div>
            <div>
                <label for="regPassword">Password</label>
                <input type="password" id="regPassword" class="input-field" required>
            </div>
            <div class="checkbox-row">
                <input type="checkbox" id="isAutoOwner">
                <label for="isAutoOwner">I am an auto owner</label>
            </div>
            <button type="submit" class="btn btn-primary">Register</button>
        </form>
        <p class="muted">Already have an account? <a href="#" id="showLogin">Login here</a></p>
    `;
    app.appendChild(registerForm);

    // Add event listeners
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    document.getElementById('showLogin').addEventListener('click', (e) => {
        e.preventDefault();
        state.currentView = 'login';
        render();
    });
}

// Render home view
function renderHome() {
    const homeView = document.createElement('div');
    homeView.className = 'container';
    homeView.innerHTML = `
        <header class="header">
            <h1 class="brand">Hoober</h1>
            <div class="header-actions">
                <span>Welcome, ${state.currentUser?.name || 'User'}</span>
                <button id="logoutBtn" class="link-btn">Logout</button>
            </div>
        </header>

        <section class="card">
            <h2>Book a Ride</h2>
            <form id="quickBookForm">
                <div>
                    <label for="pickup">Pickup Location</label>
                    <input type="text" id="pickup" class="input-field" placeholder="Enter pickup location" required>
                </div>
                <div>
                    <label for="destination">Destination</label>
                    <input type="text" id="destination" class="input-field" placeholder="Enter destination" required>
                </div>
                <button type="submit" class="btn btn-primary">Find Autos</button>
            </form>
        </section>

        <div class="grid">
            <div class="card">
                <h3>Recent Rides</h3>
                <p class="muted">Your ride history will appear here.</p>
            </div>
            <div class="card">
                <h3>How it works</h3>
                <ol class="muted">
                    <li>Enter pickup and destination</li>
                    <li>Choose your preferred auto</li>
                    <li>Confirm your ride and pay</li>
                    <li>Enjoy your ride with Hoober!</li>
                </ol>
            </div>
        </div>
    `;
    app.appendChild(homeView);

    // Add event listeners
    document.getElementById('quickBookForm').addEventListener('submit', (e) => {
        e.preventDefault();
        state.booking = {
            pickup: document.getElementById('pickup').value,
            destination: document.getElementById('destination').value,
            fare: Math.floor(Math.random() * 100) + 50 // Random fare between 50-150
        };
        state.currentView = 'book';
        render();
    });

    document.getElementById('logoutBtn').addEventListener('click', () => {
        state.currentUser = null;
        state.currentView = 'login';
        render();
    });
}

// Render book ride view
function renderBookRide() {
    const bookView = document.createElement('div');
    bookView.className = 'panel';
    bookView.innerHTML = `
        <h2>Confirm Your Ride</h2>
        <div class="route">
            <div class="point pickup">${state.booking.pickup}</div>
            <div class="point destination">${state.booking.destination}</div>
        </div>

        <h3>Available Autos</h3>
        <div id="autoOptions" class="options">
            <div class="ride-option selected" data-fare="${state.booking.fare}">
                <div class="left">
                    <div class="name">Standard Auto</div>
                    <div class="muted">Up to 3 people</div>
                </div>
                <div class="fare">₹${state.booking.fare}</div>
            </div>
            <div class="ride-option" data-fare="${state.booking.fare + 30}">
                <div class="left">
                    <div class="name">Premium Auto</div>
                    <div class="muted">Luxury ride, up to 3 people</div>
                </div>
                <div class="fare">₹${state.booking.fare + 30}</div>
            </div>
        </div>

        <div class="actions">
            <button id="confirmRideBtn" class="btn btn-primary">Confirm Ride</button>
            <button id="cancelRideBtn" class="btn btn-secondary">Cancel</button>
        </div>
    `;
    app.appendChild(bookView);

    // Add event listeners
    document.querySelectorAll('.ride-option').forEach(option => {
        option.addEventListener('click', () => {
            document.querySelectorAll('.ride-option').forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            state.booking.fare = parseInt(option.dataset.fare);
        });
    });

    document.getElementById('confirmRideBtn').addEventListener('click', () => {
        state.currentView = 'payment';
        render();
    });

    document.getElementById('cancelRideBtn').addEventListener('click', () => {
        state.currentView = 'home';
        render();
    });
}

// Render payment view
function renderPayment() {
    const paymentView = document.createElement('div');
    paymentView.className = 'panel';
    paymentView.innerHTML = `
        <h2>Payment</h2>
        <div class="fare-breakdown">
            <div class="row"><span>Fare:</span><span>₹${state.booking.fare}</span></div>
            <div class="row"><span>Taxes & Fees:</span><span>₹${Math.floor(state.booking.fare * 0.18)}</span></div>
            <div class="row total"><span>Total:</span><span>₹${Math.floor(state.booking.fare * 1.18)}</span></div>
        </div>

        <h3>Payment Method</h3>
        <div class="payment-methods">
            <label><input type="radio" name="payment" value="cash" checked> Cash</label>
            <label><input type="radio" name="payment" value="card"> Card</label>
            <label><input type="radio" name="payment" value="upi"> UPI</label>
        </div>

        <div class="actions">
            <button id="confirmPaymentBtn" class="btn btn-primary">Confirm Payment</button>
            <button id="backToRideBtn" class="btn btn-secondary">Back</button>
        </div>
    `;
    app.appendChild(paymentView);

    // Add event listeners
    document.getElementById('confirmPaymentBtn').addEventListener('click', () => {
        state.receipt = {
            bookingId: 'HBR' + Math.floor(Math.random() * 1000000),
            pickup: state.booking.pickup,
            destination: state.booking.destination,
            fare: Math.floor(state.booking.fare * 1.18),
            date: new Date().toLocaleString()
        };
        state.currentView = 'receipt';
        render();
    });

    document.getElementById('backToRideBtn').addEventListener('click', () => {
        state.currentView = 'book';
        render();
    });
}

// Render receipt view
function renderReceipt() {
    const receiptView = document.createElement('div');
    receiptView.className = 'panel';
    receiptView.innerHTML = `
        <div class="success">
            <div class="icon">✓</div>
            <h2>Ride Booked!</h2>
            <p class="muted">Your auto is on the way</p>
        </div>

        <div class="receipt">
            <div class="row"><span>Booking ID:</span><strong>${state.receipt.bookingId}</strong></div>
            <div class="row"><span>From:</span><strong>${state.receipt.pickup}</strong></div>
            <div class="row"><span>To:</span><strong>${state.receipt.destination}</strong></div>
            <div class="row total"><span>Total Paid:</span><strong>₹${state.receipt.fare}</strong></div>
        </div>

        <div class="auto-details">
            <div class="badge">A1</div>
            <div>
                <div>Auto #${Math.floor(1000 + Math.random() * 9000)}</div>
                <div class="muted">ETA: ${Math.floor(3 + Math.random() * 5)} min</div>
            </div>
        </div>

        <div class="actions">
            <button id="doneBtn" class="btn btn-primary">Done</button>
        </div>
    `;
    app.appendChild(receiptView);

    // Add event listeners
    document.getElementById('doneBtn').addEventListener('click', () => {
        state.currentView = 'home';
        state.booking = null;
        render();
    });
}

// Event handlers
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // In a real app, validate credentials with a server
    state.currentUser = {
        name: email.split('@')[0],
        email: email
    };
    state.currentView = 'home';
    render();
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const phone = document.getElementById('regPhone').value;
    const password = document.getElementById('regPassword').value;
    const isAutoOwner = document.getElementById('isAutoOwner').checked;

    // In a real app, send this data to a server
    state.currentUser = {
        name: name,
        email: email,
        phone: phone,
        isAutoOwner: isAutoOwner
    };
    state.currentView = 'home';
    render();
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', init);
