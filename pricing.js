/* ========================================
   PRICING PAGE
   ======================================== */

function renderPricingPage() {
    return `
    <div class="page page-transition">
        <section class="page-hero">
            <div class="container">
                <span class="section-tag">For Vendors</span>
                <h1>Vendor Plans & Pricing</h1>
                <p>Choose the perfect plan to grow your wedding business. Start free, upgrade anytime.</p>
            </div>
        </section>

        <section class="section">
            <div class="container">
                <!-- Toggle -->
                <div style="display:flex;justify-content:center;margin-bottom:var(--space-3xl)">
                    <div class="tabs" style="display:inline-flex">
                        <div class="tab active">Monthly</div>
                        <div class="tab">Yearly <span class="badge badge-gold" style="margin-left:4px">Save 20%</span></div>
                    </div>
                </div>

                <div class="pricing-grid stagger-children">
                    ${APP_DATA.vendorPlans.map(plan => Components.pricingCard(plan)).join('')}
                </div>
            </div>
        </section>

        <!-- Feature Comparison -->
        <section class="section" style="background:var(--bg-secondary)">
            <div class="container">
                <div class="section-header">
                    <span class="section-tag">Detailed Comparison</span>
                    <h2>Feature Comparison</h2>
                </div>
                <div style="overflow-x:auto">
                    <table class="dash-table" style="max-width:900px;margin:0 auto;background:var(--bg-card);border-radius:var(--radius-xl);overflow:hidden">
                        <thead>
                            <tr>
                                <th>Feature</th>
                                <th style="text-align:center">Starter</th>
                                <th style="text-align:center;background:rgba(198,151,63,0.08)">Professional</th>
                                <th style="text-align:center">Premium</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${[
                                ['Business Profile', '✅', '✅', '✅'],
                                ['Portfolio Photos', '5', '30', 'Unlimited'],
                                ['Monthly Inquiries', '3', '50', 'Unlimited'],
                                ['Search Ranking', 'Basic', 'Priority', 'Top Placement'],
                                ['Analytics Dashboard', '❌', '✅', '✅ Advanced'],
                                ['Chat with Customers', '❌', '✅', '✅'],
                                ['Verification Badge', '❌', '❌', '✅'],
                                ['Featured Listing', '❌', '❌', '✅'],
                                ['Social Media Integration', '❌', '✅', '✅'],
                                ['Sponsored Slots', '❌', '❌', '✅'],
                                ['Account Manager', '❌', '❌', '✅ Dedicated'],
                                ['API Access', '❌', '❌', '✅']
                            ].map(row => `
                                <tr>
                                    <td style="font-weight:var(--fw-medium)">${row[0]}</td>
                                    <td style="text-align:center">${row[1]}</td>
                                    <td style="text-align:center;background:rgba(198,151,63,0.04)">${row[2]}</td>
                                    <td style="text-align:center">${row[3]}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- Success Stories -->
        <section class="section">
            <div class="container">
                <div class="section-header">
                    <span class="section-tag">Success Stories</span>
                    <h2>What Vendors Say</h2>
                </div>
                <div class="grid-2 stagger-children">
                    ${APP_DATA.testimonials.filter(t => t.event.includes('Photographer') || t.event.includes('Mumbai')).concat([
                        {
                            text: 'Since upgrading to Premium, my bookings have tripled. The featured badge and top placement really make a difference. Best investment for my wedding photography business.',
                            name: 'Ravi Sharma Photography',
                            event: 'Premium Vendor — Delhi | 200+ bookings',
                            avatar: 'RS',
                            avatarClass: 'avatar-gold'
                        },
                        {
                            text: 'The Professional plan was the game changer. I went from 5 inquiries to 50+ per month. The analytics helped me understand what couples are looking for.',
                            name: 'Desire Decorators',
                            event: 'Professional Vendor — Jaipur | Since 2024',
                            avatar: 'DD',
                            avatarClass: 'avatar-green'
                        }
                    ]).map(t => Components.testimonialCard(t)).join('')}
                </div>
            </div>
        </section>

        <!-- CTA -->
        <section class="cta-section">
            <div class="container cta-content fade-in-up">
                <h2>Ready to Grow Your Wedding Business?</h2>
                <p>Join 5,000+ vendors and start receiving quality leads today. No credit card required for free plan.</p>
                <div class="cta-buttons">
                    <a href="#/vendor/register" class="btn btn-gold btn-lg"><i class="fas fa-rocket"></i> Start Free</a>
                    <a href="#/contact" class="btn btn-white btn-lg"><i class="fas fa-headset"></i> Talk to Sales</a>
                </div>
            </div>
        </section>

        <!-- FAQ -->
        <section class="section">
            <div class="container">
                <div class="section-header">
                    <span class="section-tag">Pricing FAQ</span>
                    <h2>Common Questions About Plans</h2>
                </div>
                <div class="faq-list stagger-children">
                    ${[
                        { q: 'Can I try before upgrading?', a: 'Absolutely! Start with our free Starter plan — no credit card needed. You can upgrade to Professional or Premium anytime when you are ready to grow.' },
                        { q: 'Can I change or cancel my plan?', a: 'Yes, you can upgrade, downgrade, or cancel your plan at any time from your vendor dashboard. Changes take effect at the start of your next billing cycle.' },
                        { q: 'Do you offer discounts for yearly billing?', a: 'Yes! Save 20% when you choose annual billing. Professional yearly is ₹9,590/year and Premium yearly is ₹23,990/year.' },
                        { q: 'What payment methods do you accept?', a: 'We accept all major credit/debit cards, UPI, net banking, and Paytm. All payments are processed securely through Razorpay.' }
                    ].map((f, i) => Components.faqItem(f, i + 200)).join('')}
                </div>
            </div>
        </section>
    </div>`;
}
