/* ========================================
   AUTH PAGES — Login / Signup
   ======================================== */

function renderLoginPage() {
    return `
    <div class="page auth-page page-transition">
        <div class="auth-card fade-in-up">
            <div class="auth-header">
                <div style="font-size:2rem;margin-bottom:var(--space-sm)">🙏</div>
                <h2>Welcome Back</h2>
                <p>Sign in to your Vivāha account</p>
            </div>

            <div class="social-login">
                <button class="social-btn"><i class="fab fa-google" style="color:#DB4437"></i> Google</button>
                <button class="social-btn"><i class="fab fa-facebook" style="color:#4267B2"></i> Facebook</button>
            </div>

            <div class="auth-divider">or sign in with email</div>

            <form onsubmit="handleLogin(event)">
                <div class="form-group">
                    <label class="form-label">Email Address</label>
                    <input type="email" class="form-input" placeholder="you@example.com" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Password</label>
                    <input type="password" class="form-input" placeholder="••••••••" required>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--space-xl)">
                    <label class="form-check">
                        <input type="checkbox"> <span style="font-size:var(--fs-sm)">Remember me</span>
                    </label>
                    <a href="#" style="font-size:var(--fs-sm);color:var(--gold)">Forgot password?</a>
                </div>
                <button type="submit" class="btn btn-primary btn-block btn-lg">Sign In</button>
            </form>

            <p class="auth-footer-text">
                Don't have an account? <a href="#/signup">Create one</a>
            </p>
            <p class="auth-footer-text" style="margin-top:var(--space-sm)">
                Are you a vendor? <a href="#/vendor/login">Vendor Login</a>
            </p>
        </div>
    </div>`;
}

function renderSignupPage() {
    return `
    <div class="page auth-page page-transition">
        <div class="auth-card fade-in-up" style="max-width:520px">
            <div class="auth-header">
                <div style="font-size:2rem;margin-bottom:var(--space-sm)">💍</div>
                <h2>Create Account</h2>
                <p>Join thousands of couples planning their dream wedding</p>
            </div>

            <div class="tabs" style="margin-bottom:var(--space-xl)">
                <div class="tab active" onclick="switchAuthTab(this, 'couple')">👫 Couple</div>
                <div class="tab" onclick="switchAuthTab(this, 'vendor')">🏪 Vendor</div>
            </div>

            <div class="social-login">
                <button class="social-btn"><i class="fab fa-google" style="color:#DB4437"></i> Google</button>
                <button class="social-btn"><i class="fab fa-facebook" style="color:#4267B2"></i> Facebook</button>
            </div>

            <div class="auth-divider">or register with email</div>

            <form onsubmit="handleSignup(event)" id="signup-form">
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-md)">
                    <div class="form-group">
                        <label class="form-label">First Name</label>
                        <input type="text" class="form-input" placeholder="Priya" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Last Name</label>
                        <input type="text" class="form-input" placeholder="Sharma" required>
                    </div>
                </div>
                <div class="form-group">
                    <label class="form-label">Email Address</label>
                    <input type="email" class="form-input" placeholder="priya@example.com" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Phone Number</label>
                    <input type="tel" class="form-input" placeholder="+91 98765 43210" required>
                </div>
                <div class="form-group">
                    <label class="form-label">City</label>
                    <select class="form-select" required>
                        <option value="">Select your city</option>
                        ${APP_DATA.cities.map(c => `<option value="${c.name}">${c.name}</option>`).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Password</label>
                    <input type="password" class="form-input" placeholder="Min 8 characters" required>
                </div>
                <div class="form-group">
                    <label class="form-check">
                        <input type="checkbox" required>
                        <span style="font-size:var(--fs-sm)">I agree to the <a href="#" style="color:var(--gold)">Terms</a> & <a href="#" style="color:var(--gold)">Privacy Policy</a></span>
                    </label>
                </div>
                <button type="submit" class="btn btn-primary btn-block btn-lg">Create Account</button>
            </form>

            <p class="auth-footer-text">
                Already have an account? <a href="#/login">Sign in</a>
            </p>
        </div>
    </div>`;
}

function renderVendorLoginPage() {
    return `
    <div class="page auth-page page-transition">
        <div class="auth-card fade-in-up">
            <div class="auth-header">
                <div style="font-size:2rem;margin-bottom:var(--space-sm)">🏪</div>
                <h2>Vendor Login</h2>
                <p>Access your vendor dashboard</p>
            </div>

            <form onsubmit="handleVendorLogin(event)">
                <div class="form-group">
                    <label class="form-label">Business Email</label>
                    <input type="email" class="form-input" placeholder="vendor@business.com" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Password</label>
                    <input type="password" class="form-input" placeholder="••••••••" required>
                </div>
                <button type="submit" class="btn btn-gold btn-block btn-lg">Sign In to Dashboard</button>
            </form>

            <p class="auth-footer-text">
                New vendor? <a href="#/vendor/register">Register your business</a>
            </p>
            <p class="auth-footer-text" style="margin-top:var(--space-sm)">
                Are you a couple? <a href="#/login">Customer Login</a>
            </p>
        </div>
    </div>`;
}

function renderVendorRegisterPage() {
    return `
    <div class="page auth-page page-transition">
        <div class="auth-card fade-in-up" style="max-width:560px">
            <div class="auth-header">
                <div style="font-size:2rem;margin-bottom:var(--space-sm)">🚀</div>
                <h2>Grow Your Wedding Business</h2>
                <p>Join 5,000+ verified vendors. Get leads, showcase your work, and build your brand.</p>
            </div>

            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:var(--space-md);margin-bottom:var(--space-xl);text-align:center">
                <div style="padding:var(--space-md);background:var(--bg-secondary);border-radius:var(--radius-lg)">
                    <div style="font-size:1.5rem;margin-bottom:4px">📋</div>
                    <div style="font-size:var(--fs-xs);color:var(--text-tertiary)">Free Listing</div>
                </div>
                <div style="padding:var(--space-md);background:var(--bg-secondary);border-radius:var(--radius-lg)">
                    <div style="font-size:1.5rem;margin-bottom:4px">📈</div>
                    <div style="font-size:var(--fs-xs);color:var(--text-tertiary)">Quality Leads</div>
                </div>
                <div style="padding:var(--space-md);background:var(--bg-secondary);border-radius:var(--radius-lg)">
                    <div style="font-size:1.5rem;margin-bottom:4px">✅</div>
                    <div style="font-size:var(--fs-xs);color:var(--text-tertiary)">Trust Badge</div>
                </div>
            </div>

            <form onsubmit="handleVendorRegister(event)">
                <div class="form-group">
                    <label class="form-label">Business Name</label>
                    <input type="text" class="form-input" placeholder="e.g., Royal Celebrations" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Category</label>
                    <select class="form-select" required>
                        <option value="">Select your service category</option>
                        ${APP_DATA.categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
                    </select>
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-md)">
                    <div class="form-group">
                        <label class="form-label">Contact Name</label>
                        <input type="text" class="form-input" placeholder="Your name" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Phone</label>
                        <input type="tel" class="form-input" placeholder="+91" required>
                    </div>
                </div>
                <div class="form-group">
                    <label class="form-label">Email</label>
                    <input type="email" class="form-input" placeholder="business@email.com" required>
                </div>
                <div class="form-group">
                    <label class="form-label">City</label>
                    <select class="form-select" required>
                        <option value="">Select city</option>
                        ${APP_DATA.cities.map(c => `<option value="${c.name}">${c.name}</option>`).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Password</label>
                    <input type="password" class="form-input" placeholder="Min 8 characters" required>
                </div>
                <div class="form-group">
                    <label class="form-check">
                        <input type="checkbox" required>
                        <span style="font-size:var(--fs-sm)">I agree to the <a href="#" style="color:var(--gold)">Vendor Terms</a></span>
                    </label>
                </div>
                <button type="submit" class="btn btn-gold btn-block btn-lg">Register My Business</button>
            </form>

            <p class="auth-footer-text">
                Already registered? <a href="#/vendor/login">Vendor Login</a>
            </p>
        </div>
    </div>`;
}

function switchAuthTab(el, type) {
    el.parentElement.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
    if (type === 'vendor') {
        window.location.hash = '#/vendor/register';
    }
}

function handleLogin(e) {
    e.preventDefault();
    showToast('Logged in successfully! 🎉');
    setTimeout(() => { window.location.hash = '#/customer/dashboard'; }, 800);
}

function handleSignup(e) {
    e.preventDefault();
    showToast('Account created! Welcome to Vivāha 🎉');
    setTimeout(() => { window.location.hash = '#/customer/dashboard'; }, 800);
}

function handleVendorLogin(e) {
    e.preventDefault();
    showToast('Welcome back! 🎉');
    setTimeout(() => { window.location.hash = '#/vendor/dashboard'; }, 800);
}

function handleVendorRegister(e) {
    e.preventDefault();
    showToast('Registration successful! Welcome aboard 🚀');
    setTimeout(() => { window.location.hash = '#/vendor/dashboard'; }, 800);
}
