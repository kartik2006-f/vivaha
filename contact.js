/* ========================================
   CONTACT PAGE
   ======================================== */

function renderContactPage() {
    return `
    <div class="page page-transition">
        <section class="page-hero">
            <div class="container">
                <span class="section-tag">Get In Touch</span>
                <h1>Contact Us</h1>
                <p>We'd love to hear from you. Whether you're a couple or a vendor, our team is here to help.</p>
            </div>
        </section>

        <section class="section">
            <div class="container">
                <div class="contact-grid">
                    <!-- Contact Form -->
                    <div class="fade-in-up">
                        <h3 style="font-size:var(--fs-xl);margin-bottom:var(--space-xl)">Send us a Message</h3>
                        <form onsubmit="handleContactForm(event)">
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
                                <input type="tel" class="form-input" placeholder="+91 98765 43210">
                            </div>
                            <div class="form-group">
                                <label class="form-label">I am a</label>
                                <select class="form-select" required>
                                    <option value="">Select your role</option>
                                    <option>Couple planning a wedding</option>
                                    <option>Wedding vendor</option>
                                    <option>Wedding planner / agency</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Message</label>
                                <textarea class="form-textarea" rows="5" placeholder="Tell us how we can help you..." required></textarea>
                            </div>
                            <button type="submit" class="btn btn-primary btn-lg">
                                <i class="fas fa-paper-plane"></i> Send Message
                            </button>
                        </form>
                    </div>

                    <!-- Contact Info -->
                    <div class="fade-in-up">
                        <h3 style="font-size:var(--fs-xl);margin-bottom:var(--space-xl)">Other Ways to Reach Us</h3>
                        
                        <div class="contact-info-card">
                            <div class="contact-icon"><i class="fas fa-envelope"></i></div>
                            <div>
                                <h4 style="font-size:var(--fs-base);margin-bottom:4px">Email Us</h4>
                                <p style="font-size:var(--fs-sm)">hello@vivaha.in</p>
                                <p style="font-size:var(--fs-sm)">support@vivaha.in</p>
                            </div>
                        </div>

                        <div class="contact-info-card">
                            <div class="contact-icon"><i class="fas fa-phone"></i></div>
                            <div>
                                <h4 style="font-size:var(--fs-base);margin-bottom:4px">Call Us</h4>
                                <p style="font-size:var(--fs-sm)">+91 98765 43210</p>
                                <p style="font-size:var(--fs-xs);color:var(--text-muted)">Mon-Sat, 9am - 7pm IST</p>
                            </div>
                        </div>

                        <div class="contact-info-card">
                            <div class="contact-icon"><i class="fab fa-whatsapp"></i></div>
                            <div>
                                <h4 style="font-size:var(--fs-base);margin-bottom:4px">WhatsApp</h4>
                                <p style="font-size:var(--fs-sm)">+91 98765 43210</p>
                                <p style="font-size:var(--fs-xs);color:var(--text-muted)">Quick responses within 30 min</p>
                            </div>
                        </div>

                        <div class="contact-info-card">
                            <div class="contact-icon"><i class="fas fa-map-marker-alt"></i></div>
                            <div>
                                <h4 style="font-size:var(--fs-base);margin-bottom:4px">Office</h4>
                                <p style="font-size:var(--fs-sm)">123 Wedding Lane, Connaught Place<br>New Delhi, India 110001</p>
                            </div>
                        </div>

                        <div style="margin-top:var(--space-xl);padding:var(--space-xl);background:var(--bg-secondary);border-radius:var(--radius-xl)">
                            <h4 style="font-size:var(--fs-base);margin-bottom:var(--space-md)">Follow Us</h4>
                            <div style="display:flex;gap:var(--space-sm)">
                                <a href="#" class="btn btn-ghost btn-icon" style="border:1px solid var(--border-color)"><i class="fab fa-instagram"></i></a>
                                <a href="#" class="btn btn-ghost btn-icon" style="border:1px solid var(--border-color)"><i class="fab fa-facebook"></i></a>
                                <a href="#" class="btn btn-ghost btn-icon" style="border:1px solid var(--border-color)"><i class="fab fa-youtube"></i></a>
                                <a href="#" class="btn btn-ghost btn-icon" style="border:1px solid var(--border-color)"><i class="fab fa-pinterest"></i></a>
                                <a href="#" class="btn btn-ghost btn-icon" style="border:1px solid var(--border-color)"><i class="fab fa-x-twitter"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- FAQ Mini -->
        <section class="section" style="background:var(--bg-secondary)">
            <div class="container">
                <div class="section-header">
                    <span class="section-tag">FAQ</span>
                    <h2>Common Questions</h2>
                </div>
                <div class="faq-list stagger-children">
                    ${APP_DATA.faqs.slice(0, 4).map((f, i) => Components.faqItem(f, i + 100)).join('')}
                </div>
            </div>
        </section>
    </div>`;
}

function handleContactForm(e) {
    e.preventDefault();
    showToast('Message sent successfully! We\'ll get back to you soon 🙏');
}
