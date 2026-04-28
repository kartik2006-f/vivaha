/* ========================================
   CUSTOMER DASHBOARD
   ======================================== */

function renderCustomerDashboard() {
    const completedTasks = APP_DATA.checklist.filter(c => c.done).length;
    const totalTasks = APP_DATA.checklist.length;
    const taskProgress = Math.round((completedTasks / totalTasks) * 100);
    
    const totalBudget = APP_DATA.budgetItems.reduce((s, b) => s + b.allocated, 0);
    const totalSpent = APP_DATA.budgetItems.reduce((s, b) => s + b.spent, 0);
    const budgetProgress = Math.round((totalSpent / totalBudget) * 100);

    // Countdown to wedding
    const weddingDate = new Date('2025-12-15');
    const now = new Date();
    const diff = weddingDate - now;
    const days = Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
    const hours = Math.max(0, Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));
    const mins = Math.max(0, Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)));

    return `
    <div class="dashboard-layout page-transition">
        <!-- Sidebar -->
        <aside class="dashboard-sidebar">
            <div style="padding:0 var(--space-xl);margin-bottom:var(--space-xl)">
                <div style="display:flex;align-items:center;gap:var(--space-md)">
                    <div class="avatar avatar-lg avatar-rose">PS</div>
                    <div>
                        <div style="font-weight:var(--fw-semibold)">Priya & Rahul</div>
                        <div style="font-size:var(--fs-xs);color:var(--text-muted)">Delhi | Dec 15, 2025</div>
                    </div>
                </div>
            </div>
            <nav class="sidebar-nav">
                <div class="sidebar-section">
                    <div class="sidebar-section-title">Planning</div>
                    <div class="sidebar-link active" onclick="showDashSection('overview')"><i class="fas fa-home"></i> Overview</div>
                    <div class="sidebar-link" onclick="showDashSection('checklist')"><i class="fas fa-tasks"></i> Checklist <span class="sidebar-badge">${totalTasks - completedTasks}</span></div>
                    <div class="sidebar-link" onclick="showDashSection('budget')"><i class="fas fa-wallet"></i> Budget</div>
                    <div class="sidebar-link" onclick="showDashSection('vendors')"><i class="fas fa-heart"></i> Saved Vendors</div>
                </div>
                <div class="sidebar-section">
                    <div class="sidebar-section-title">Communication</div>
                    <div class="sidebar-link" onclick="showDashSection('inquiries')"><i class="fas fa-envelope"></i> Inquiries <span class="sidebar-badge">3</span></div>
                    <div class="sidebar-link" onclick="showDashSection('bookings')"><i class="fas fa-calendar-check"></i> Bookings</div>
                    <div class="sidebar-link" onclick="showDashSection('messages')"><i class="fas fa-comments"></i> Messages <span class="sidebar-badge">2</span></div>
                </div>
                <div class="sidebar-section">
                    <div class="sidebar-section-title">Account</div>
                    <div class="sidebar-link"><i class="fas fa-user-edit"></i> Profile</div>
                    <div class="sidebar-link"><i class="fas fa-cog"></i> Settings</div>
                    <div class="sidebar-link" onclick="window.location.hash='#/'"><i class="fas fa-sign-out-alt"></i> Logout</div>
                </div>
            </nav>
        </aside>

        <!-- Main Content -->
        <main class="dashboard-main" id="dash-content">
            <div class="dashboard-header">
                <div>
                    <h2 class="dashboard-title">Welcome, Priya & Rahul 💕</h2>
                    <p class="dashboard-subtitle">Your wedding planning hub — everything in one place</p>
                </div>
                <a href="#/vendors" class="btn btn-gold"><i class="fas fa-search"></i> Find Vendors</a>
            </div>

            <!-- Countdown -->
            <div class="dash-card" style="margin-bottom:var(--space-xl);background:linear-gradient(135deg,var(--maroon),var(--rose-dark));color:var(--white);border:none">
                <div class="dash-card-body" style="text-align:center;padding:var(--space-2xl)">
                    <div style="font-size:var(--fs-sm);opacity:0.8;margin-bottom:var(--space-sm);font-family:var(--font-accent);text-transform:uppercase;letter-spacing:2px">Your Wedding Day</div>
                    <div class="countdown-display">
                        <div class="countdown-unit" style="background:rgba(255,255,255,0.1)">
                            <div class="countdown-number" style="color:var(--gold-light)">${days}</div>
                            <div class="countdown-label" style="color:rgba(255,255,255,0.7)">Days</div>
                        </div>
                        <div class="countdown-unit" style="background:rgba(255,255,255,0.1)">
                            <div class="countdown-number" style="color:var(--gold-light)">${hours}</div>
                            <div class="countdown-label" style="color:rgba(255,255,255,0.7)">Hours</div>
                        </div>
                        <div class="countdown-unit" style="background:rgba(255,255,255,0.1)">
                            <div class="countdown-number" style="color:var(--gold-light)">${mins}</div>
                            <div class="countdown-label" style="color:rgba(255,255,255,0.7)">Minutes</div>
                        </div>
                    </div>
                    <div style="margin-top:var(--space-md);font-size:var(--fs-sm);opacity:0.8">December 15, 2025 — Delhi</div>
                </div>
            </div>

            <!-- Stats -->
            <div class="dash-stats-grid">
                ${Components.dashStat('fas fa-heart', 'rose', '8', 'Saved Vendors')}
                ${Components.dashStat('fas fa-envelope', 'gold', '5', 'Inquiries Sent')}
                ${Components.dashStat('fas fa-calendar-check', 'green', '3', 'Bookings')}
                ${Components.dashStat('fas fa-tasks', 'blue', `${completedTasks}/${totalTasks}`, 'Tasks Done')}
            </div>

            <!-- Progress Row -->
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-xl);margin-bottom:var(--space-xl)">
                <!-- Checklist Progress -->
                <div class="dash-card">
                    <div class="dash-card-header">
                        <span class="dash-card-title"><i class="fas fa-tasks" style="color:var(--gold)"></i> Wedding Checklist</span>
                        <a href="#" class="btn btn-ghost btn-sm" onclick="showDashSection('checklist');return false">View All</a>
                    </div>
                    <div class="dash-card-body">
                        <div style="display:flex;justify-content:space-between;margin-bottom:var(--space-sm)">
                            <span style="font-size:var(--fs-sm);color:var(--text-tertiary)">${completedTasks} of ${totalTasks} completed</span>
                            <strong style="color:var(--gold)">${taskProgress}%</strong>
                        </div>
                        <div class="progress-bar" style="margin-bottom:var(--space-lg)">
                            <div class="progress-bar-fill" style="width:${taskProgress}%"></div>
                        </div>
                        ${APP_DATA.checklist.slice(0, 5).map(item => `
                            <div class="checklist-item ${item.done ? 'done' : ''}">
                                <input type="checkbox" ${item.done ? 'checked' : ''} style="accent-color:var(--gold)">
                                <span class="checklist-text">${item.text}</span>
                                <span class="checklist-date">${item.date}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Budget Overview -->
                <div class="dash-card">
                    <div class="dash-card-header">
                        <span class="dash-card-title"><i class="fas fa-wallet" style="color:var(--gold)"></i> Budget Tracker</span>
                        <a href="#" class="btn btn-ghost btn-sm" onclick="showDashSection('budget');return false">View All</a>
                    </div>
                    <div class="dash-card-body">
                        <div style="text-align:center;margin-bottom:var(--space-lg)">
                            <div style="font-size:var(--fs-xs);color:var(--text-muted);text-transform:uppercase;letter-spacing:1px">Total Budget</div>
                            <div style="font-family:var(--font-heading);font-size:var(--fs-3xl);font-weight:var(--fw-bold);color:var(--gold)">${formatCurrency(totalBudget)}</div>
                            <div style="font-size:var(--fs-sm);color:var(--text-tertiary)">Spent: ${formatCurrency(totalSpent)} (${budgetProgress}%)</div>
                        </div>
                        <div class="progress-bar" style="margin-bottom:var(--space-lg)">
                            <div class="progress-bar-fill" style="width:${budgetProgress}%"></div>
                        </div>
                        ${APP_DATA.budgetItems.slice(0, 5).map(item => `
                            <div class="budget-item">
                                <span class="budget-category">${item.category}</span>
                                <div style="text-align:right">
                                    <span class="budget-amount">${formatCurrency(item.spent)}</span>
                                    <span style="font-size:var(--fs-xs);color:var(--text-muted)"> / ${formatCurrency(item.allocated)}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <!-- Recent Bookings -->
            <div class="dash-card">
                <div class="dash-card-header">
                    <span class="dash-card-title"><i class="fas fa-calendar" style="color:var(--gold)"></i> Recent Bookings</span>
                </div>
                <div style="overflow-x:auto">
                    <table class="dash-table">
                        <thead>
                            <tr>
                                <th>Vendor</th>
                                <th>Category</th>
                                <th>Date</th>
                                <th>Amount</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>Royal Celebrations</strong></td>
                                <td>Wedding Planner</td>
                                <td>Dec 15, 2025</td>
                                <td style="color:var(--gold);font-weight:var(--fw-semibold)">₹3,50,000</td>
                                <td><span class="badge badge-status confirmed">Confirmed</span></td>
                            </tr>
                            <tr>
                                <td><strong>Shutter Stories</strong></td>
                                <td>Photography</td>
                                <td>Dec 14-16, 2025</td>
                                <td style="color:var(--gold);font-weight:var(--fw-semibold)">₹1,20,000</td>
                                <td><span class="badge badge-status confirmed">Confirmed</span></td>
                            </tr>
                            <tr>
                                <td><strong>Regal Mandap</strong></td>
                                <td>Decoration</td>
                                <td>Dec 15, 2025</td>
                                <td style="color:var(--gold);font-weight:var(--fw-semibold)">₹2,50,000</td>
                                <td><span class="badge badge-status pending">Pending</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Recommended Vendors -->
            <div style="margin-top:var(--space-2xl)">
                <h3 style="font-size:var(--fs-xl);margin-bottom:var(--space-lg)">
                    <i class="fas fa-sparkles" style="color:var(--gold)"></i> Recommended for You
                </h3>
                <div class="vendors-scroll" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">
                    ${APP_DATA.vendors.filter(v => !v.featured).slice(0, 3).map(v => Components.vendorCard(v)).join('')}
                </div>
            </div>
        </main>
    </div>`;
}

function showDashSection(section) {
    showToast(`Viewing: ${section}`);
    // In a real app, this would switch dashboard panels
}
