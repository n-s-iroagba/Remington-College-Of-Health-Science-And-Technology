/**
 * Remington Admissions Portal - State & Demo Coordinator
 * Coordinates simulated backend state in localStorage to enable a fully connected,
 * interactive walk-through of the entire Remington College admissions process.
 */

// --- 1. CONFIGURATION & ROLES ---
const PAGES = {
    landing: '../landing_page/landing_page.html',
    login: '../login_page/login_page.html',
    applicant_dashboard: '../applicant_dashboard/applicant_dashboard.html',
    biodata_wizard: '../application_wizard_biodata/application_wizard_biodata.html',
    checkout: '../payment_checkout/payment_checkout.html',
    admin_review: '../admin_review/admin_review.html',
    score_entry: '../score_entry_approval/score_entry_approval.html',
    board_dashboard: '../board_dashboard/board_dashboard.html',
    board_panel: '../board_panel/board_panel.html',
    system_admin: '../system_admin_panel/system_admin_panel.html',
    head_admissions: '../head_admissions_dashboard/head_admissions_dashboard.html',
    head_ict: '../head_ict_dashboard/head_ict_dashboard.html',
    ict_officer: '../ict_officer_dashboard/ict_officer_dashboard.html',
    payment_receipt: '../payment_receipt/payment_receipt.html',
    admission_status: '../admission_status/admission_status.html',
    admission_letter: '../admission_letter/admission_letter.html',
    exam_slip: '../exam_slip/exam_slip.html'
};

const ROLES = {
    APPLICANT: 'applicant',
    REGISTRAR: 'admission-officer', // Registrar / Admissions Officer
    ICT: 'ict-officer',            // ICT Officer / Score Maker
    BOARD: 'chairman',             // Board Chairman / Checker
    ADMIN: 'administrator',        // System Admin
    HEAD_ADMISSIONS: 'head-admissions',
    HEAD_ICT: 'head-ict'
};

// --- 2. LOCALSTORAGE STATE INITIALIZATION ---
function initDatabase() {
    const defaultState = {
        currentUser: {
            role: ROLES.APPLICANT,
            name: 'John Doe',
            id: 'RC-9921'
        },
        applicant: {
            id: 'RC-9921',
            name: 'John Doe',
            email: 'j.doe@example.com',
            program: 'B.Sc. Nursing',
            biodataCompleted: false,
            biodata: null,
            documentsUploaded: false,
            documents: {},
            paymentCompleted: false,
            paymentDetails: null,
            examScore: null,
            examStatus: 'Pending', // 'Pending', 'Entered', 'Approved'
            admissionStatus: 'Review Pending', // 'Review Pending', 'Recommended', 'Approved', 'Rejected'
            notes: '',
            auditLog: [
                { action: 'Account Created', operator: 'System', time: new Date(Date.now() - 86400000 * 3).toLocaleString() }
            ]
        },
        otherApplicants: [
            { id: 'RC-2026-0492', name: 'Jonathan Sterling', program: 'Medicine & Surgery', examScore: 94.2, examStatus: 'Approved', admissionStatus: 'Recommended', verified: true },
            { id: 'RC-2026-1185', name: 'Alicia Mendoza', program: 'Nursing Science', examScore: 88.5, examStatus: 'Approved', admissionStatus: 'Recommended', verified: true },
            { id: 'RC-2026-0922', name: 'David Belcher', program: 'Pharmacy', examScore: 76.0, examStatus: 'Entered', admissionStatus: 'Review Pending', verified: false },
            { id: 'RC-2026-3310', name: 'Kimberly Rose', program: 'Medical Laboratory', examScore: 62.4, examStatus: 'Approved', admissionStatus: 'Rejected', verified: true }
        ],
        settings: {
            cloudinaryConnected: true,
            paystackConnected: true,
            biometricSessionActive: true
        }
    };

    if (!localStorage.getItem('remington_db')) {
        localStorage.setItem('remington_db', JSON.stringify(defaultState));
    }
}

function getDatabase() {
    return JSON.parse(localStorage.getItem('remington_db'));
}

function saveDatabase(db) {
    localStorage.setItem('remington_db', JSON.stringify(db));
}

function resetDatabase() {
    localStorage.removeItem('remington_db');
    initDatabase();
    alert('Demo database reset to default state.');
    location.reload();
}

// Initialize on script load
initDatabase();

// --- 3. HELPER FUNCTIONS ---
function updateApplicantState(updates) {
    const db = getDatabase();
    db.applicant = { ...db.applicant, ...updates };
    saveDatabase(db);
}

function addAuditLog(action, operator) {
    const db = getDatabase();
    db.applicant.auditLog.unshift({
        action: action,
        operator: operator,
        time: new Date().toLocaleString()
    });
    saveDatabase(db);
}

// --- 4. FLOATING DEMO PANEL BUILDER ---
function injectDemoPanel() {
    const db = getDatabase();
    const currentPath = window.location.pathname;
    const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1);

    // Create container
    const panel = document.createElement('div');
    panel.id = 'demo-control-panel';
    panel.className = 'fixed bottom-4 right-4 z-[9999] font-body-sm';

    // Style sheets injection if not loaded
    const style = document.createElement('style');
    style.innerHTML = `
        #demo-control-panel * {
            box-sizing: border-box;
        }
        .demo-card {
            background: rgba(15, 23, 42, 0.95) !important;
            backdrop-filter: blur(12px);
            border: 2px solid #722F37 !important;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6) !important;
            border-radius: 12px;
            width: 320px;
            color: #dae2fd;
            transition: all 0.3s ease;
        }
        .demo-header {
            background: #722F37;
            padding: 10px 14px;
            border-top-left-radius: 9px;
            border-top-right-radius: 9px;
            display: flex;
            justify-between: space-between;
            align-items: center;
            cursor: pointer;
            font-weight: bold;
            color: white;
        }
        .demo-body {
            padding: 14px;
            display: none;
            max-height: 480px;
            overflow-y: auto;
        }
        .demo-body.open {
            display: block;
        }
        .demo-section-title {
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            color: #ffb2b8;
            margin-bottom: 8px;
            font-weight: 600;
            border-bottom: 1px solid rgba(114, 47, 55, 0.3);
            padding-bottom: 2px;
            margin-top: 12px;
        }
        .demo-btn {
            background: rgba(114, 47, 55, 0.2);
            border: 1px solid rgba(114, 47, 55, 0.4);
            color: #ffb2b8;
            padding: 6px 10px;
            border-radius: 6px;
            font-size: 12px;
            cursor: pointer;
            width: 100%;
            text-align: left;
            margin-bottom: 6px;
            transition: all 0.2s;
            display: flex;
            align-items: center;
            gap: 6px;
        }
        .demo-btn:hover {
            background: #722F37;
            color: white;
        }
        .demo-badge {
            font-size: 10px;
            padding: 2px 6px;
            border-radius: 4px;
            font-weight: bold;
        }
        .badge-success { background: rgba(16, 185, 129, 0.2); color: #10b981; border: 1px solid rgba(16, 185, 129, 0.4); }
        .badge-warning { background: rgba(245, 158, 11, 0.2); color: #f59e0b; border: 1px solid rgba(245, 158, 11, 0.4); }
        .badge-danger { background: rgba(239, 68, 68, 0.2); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.4); }
        .badge-info { background: rgba(59, 130, 246, 0.2); color: #3b82f6; border: 1px solid rgba(59, 130, 246, 0.4); }
    `;
    document.head.appendChild(style);

    const isCollapsed = localStorage.getItem('demo_panel_collapsed') === 'true';

    // Panel HTML content
    panel.innerHTML = `
        <div class="demo-card">
            <div class="demo-header" id="demo-header-btn">
                <span style="display:flex; align-items:center; gap:6px;">
                    <span class="material-symbols-outlined" style="font-size:20px;">manufacturing</span>
                    Demo Control Panel
                </span>
                <span class="material-symbols-outlined" id="demo-toggle-icon">${isCollapsed ? 'expand_less' : 'expand_more'}</span>
            </div>
            <div class="demo-body ${isCollapsed ? '' : 'open'}" id="demo-body-content">
                <div class="demo-section-title">Current Pipeline State (John Doe)</div>
                <div style="font-size: 12px; space-y-2;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                        <span>Bio-data form:</span>
                        <span class="demo-badge ${db.applicant.biodataCompleted ? 'badge-success' : 'badge-warning'}">
                            ${db.applicant.biodataCompleted ? 'Completed' : 'Pending'}
                        </span>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                        <span>Cloudinary Upload:</span>
                        <span class="demo-badge ${db.applicant.documentsUploaded ? 'badge-success' : 'badge-warning'}">
                            ${db.applicant.documentsUploaded ? 'Uploaded' : 'Pending'}
                        </span>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                        <span>Paystack Checkout:</span>
                        <span class="demo-badge ${db.applicant.paymentCompleted ? 'badge-success' : 'badge-warning'}">
                            ${db.applicant.paymentCompleted ? 'Paid' : 'Unpaid'}
                        </span>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                        <span>Exam Score Entry:</span>
                        <span class="demo-badge ${db.applicant.examScore !== null ? 'badge-success' : 'badge-warning'}">
                            ${db.applicant.examScore !== null ? db.applicant.examScore + '% (' + db.applicant.examStatus + ')' : 'Pending'}
                        </span>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                        <span>Admissions Verdict:</span>
                        <span class="demo-badge ${db.applicant.admissionStatus === 'Approved' ? 'badge-success' : (db.applicant.admissionStatus === 'Rejected' ? 'badge-danger' : 'badge-info')}">
                            ${db.applicant.admissionStatus}
                        </span>
                    </div>
                </div>

                <div class="demo-section-title">Jump to User Role View</div>
                <button class="demo-btn" onclick="switchDemoPage('applicant_dashboard')">
                    <span class="material-symbols-outlined" style="font-size:16px;">person</span>
                    Applicant (John Doe)
                </button>
                <button class="demo-btn" onclick="switchDemoPage('admin_review')">
                    <span class="material-symbols-outlined" style="font-size:16px;">admin_panel_settings</span>
                    Registrar Review Queue
                </button>
                <button class="demo-btn" onclick="switchDemoPage('ict_officer')">
                    <span class="material-symbols-outlined" style="font-size:16px;">monitor_heart</span>
                    ICT Officer Portal
                </button>
                <button class="demo-btn" onclick="switchDemoPage('score_entry')">
                    <span class="material-symbols-outlined" style="font-size:16px;">grade</span>
                    ICT Score Maker-Checker
                </button>
                <button class="demo-btn" onclick="switchDemoPage('head_admissions')">
                    <span class="material-symbols-outlined" style="font-size:16px;">account_balance</span>
                    Head of Admissions
                </button>
                <button class="demo-btn" onclick="switchDemoPage('head_ict')">
                    <span class="material-symbols-outlined" style="font-size:16px;">terminal</span>
                    Head of ICT Governance
                </button>
                <button class="demo-btn" onclick="switchDemoPage('board_panel')">
                    <span class="material-symbols-outlined" style="font-size:16px;">groups</span>
                    Board Decision Panel
                </button>
                <button class="demo-btn" onclick="switchDemoPage('system_admin')">
                    <span class="material-symbols-outlined" style="font-size:16px;">settings</span>
                    System Administrator
                </button>

                <div class="demo-section-title">Developer Utilities</div>
                <button class="demo-btn" style="background:rgba(239, 68, 68, 0.1); border-color:rgba(239, 68, 68, 0.3); color:#ef4444;" onclick="resetDemoDB()">
                    <span class="material-symbols-outlined" style="font-size:16px;">restart_alt</span>
                    Reset Demo Database
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(panel);

    // Collapsible Logic
    const headerBtn = document.getElementById('demo-header-btn');
    const bodyContent = document.getElementById('demo-body-content');
    const toggleIcon = document.getElementById('demo-toggle-icon');

    headerBtn.addEventListener('click', () => {
        const isCurrentlyOpen = bodyContent.classList.contains('open');
        if (isCurrentlyOpen) {
            bodyContent.classList.remove('open');
            toggleIcon.textContent = 'expand_less';
            localStorage.setItem('demo_panel_collapsed', 'true');
        } else {
            bodyContent.classList.add('open');
            toggleIcon.textContent = 'expand_more';
            localStorage.setItem('demo_panel_collapsed', 'false');
        }
    });
}

// Global functions exposed for the injected panel buttons
window.switchDemoPage = function (pageKey) {
    if (PAGES[pageKey]) {
        window.location.href = PAGES[pageKey];
    } else {
        alert('Page link not found: ' + pageKey);
    }
};

window.resetDemoDB = function () {
    if (confirm('Are you sure you want to reset all states? This will clear localStorage.')) {
        resetDatabase();
    }
};

// --- 5. PAGE-SPECIFIC INTERACTIVE OPERATION HANDLING ---
function runPageSpecificInteractions() {
    const currentPath = window.location.pathname;
    const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1);
    const db = getDatabase();

    // 5a. LANDING PAGE
    if (pageName.includes('landing_page.html')) {
        // Map CTA buttons to Login Page
        const applyBtns = document.querySelectorAll('button, a');
        applyBtns.forEach(btn => {
            const txt = btn.textContent;
            if (txt.includes('Apply') || txt.includes('Login') || txt.includes('Start') || txt.includes('Initialize')) {
                btn.onclick = (e) => {
                    e.preventDefault();
                    window.location.href = PAGES.login;
                };
            }
        });
    }

    // 5b. LOGIN PAGE
    if (pageName.includes('login_page.html')) {
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.onsubmit = function (e) {
                e.preventDefault();
                const btn = loginForm.querySelector('button[type="submit"]');
                const emailInput = document.getElementById('email').value;

                btn.disabled = true;
                btn.innerHTML = '<span class="material-symbols-outlined animate-spin" style="font-size:18px;">progress_activity</span> Authenticating...';

                setTimeout(() => {
                    btn.innerHTML = '<span class="material-symbols-outlined text-tertiary">check_circle</span> Access Granted';
                    btn.style.backgroundColor = '#04502a';

                    setTimeout(() => {
                        const roleBtn = document.querySelector('.role-tab-active');
                        const isApplicant = roleBtn && roleBtn.textContent.includes('Applicant');

                        if (isApplicant) {
                            db.currentUser = { role: ROLES.APPLICANT, name: 'John Doe', id: 'RC-9921' };
                            saveDatabase(db);
                            window.location.href = PAGES.applicant_dashboard;
                        } else {
                            const staffRole = document.getElementById('role-select').value;
                            db.currentUser = { role: staffRole, name: 'Admin Staff', id: 'RC-ADMIN-01' };
                            saveDatabase(db);

                            if (staffRole === ROLES.REGISTRAR) {
                                window.location.href = PAGES.admin_review;
                            } else if (staffRole === ROLES.ICT) {
                                window.location.href = PAGES.ict_officer;
                            } else if (staffRole === ROLES.BOARD) {
                                window.location.href = PAGES.board_dashboard;
                            } else if (staffRole === ROLES.ADMIN) {
                                window.location.href = PAGES.system_admin;
                            } else if (staffRole === ROLES.HEAD_ADMISSIONS) {
                                window.location.href = PAGES.head_admissions;
                            } else if (staffRole === ROLES.HEAD_ICT) {
                                window.location.href = PAGES.head_ict;
                            } else {
                                window.location.href = PAGES.admin_review;
                            }
                        }
                    }, 1000);
                }, 1200);
            };
        }
    }

    // 5c. APPLICANT DASHBOARD
    if (pageName.includes('applicant_dashboard.html')) {
        // Sync header details
        const headerWelcome = document.querySelector('.font-label-md.text-on-surface');
        if (headerWelcome) headerWelcome.textContent = `Welcome, ${db.applicant.name}`;

        // Sync current standing status
        const statusBadge = document.querySelector('.font-label-md');
        if (statusBadge && statusBadge.textContent.trim() !== 'Step 3: Secure Payment') {
            if (db.applicant.admissionStatus === 'Approved') {
                statusBadge.textContent = db.applicant.acceptancePaid ? 'Admitted (Secured)' : 'Admitted (Fee Pending)';
            } else {
                statusBadge.textContent = db.applicant.admissionStatus;
            }
            const dot = statusBadge.parentElement.querySelector('.w-2.h-2');
            if (dot) {
                if (db.applicant.admissionStatus === 'Approved') {
                    if (db.applicant.acceptancePaid) {
                        dot.className = 'w-2 h-2 rounded-full bg-tertiary'; // Green
                        statusBadge.className = 'text-tertiary font-label-md';
                    } else {
                        dot.className = 'w-2 h-2 rounded-full bg-primary animate-pulse'; // Amber
                        statusBadge.className = 'text-primary font-label-md';
                    }
                } else if (db.applicant.admissionStatus === 'Rejected') {
                    dot.className = 'w-2 h-2 rounded-full bg-error'; // Red
                    statusBadge.className = 'text-error font-label-md';
                } else {
                    dot.className = 'w-2 h-2 rounded-full bg-primary animate-pulse'; // Amber
                    statusBadge.className = 'text-primary font-label-md';
                }
            }
        }

        // Sync completion bar
        let completion = 25;
        if (db.applicant.biodataCompleted) completion += 25;
        if (db.applicant.documentsUploaded) completion += 25;
        if (db.applicant.paymentCompleted) completion += 25;
        if (db.applicant.admissionStatus === 'Approved') {
            if (db.applicant.acceptancePaid) {
                completion = 100;
            } else {
                completion = 90;
            }
        }

        const pctText = document.querySelector('.text-primary');
        if (pctText && pctText.textContent.includes('%') && !pctText.closest('.demo-card')) {
            pctText.textContent = `${completion}%`;
        }
        const pctBar = document.querySelector('.bg-primary-container');
        if (pctBar && !pctBar.closest('.demo-card')) {
            pctBar.style.width = `${completion}%`;
        }

        // Update status helper paragraph
        const statusItalic = document.querySelector('p.italic');
        if (statusItalic) {
            if (db.applicant.admissionStatus === 'Approved') {
                if (db.applicant.acceptancePaid) {
                    statusItalic.innerHTML = `"<strong>Admissions Offer Secured!</strong> Your Acceptance Fee has been verified. You can now download your official Admission Letter."`;
                } else {
                    statusItalic.innerHTML = `"<strong>Congratulations!</strong> You have been offered provisional admission. Please pay the Acceptance Fee of ₦50,000 to secure your seat."`;
                }
            } else if (db.applicant.admissionStatus === 'Recommended') {
                statusItalic.innerHTML = `"Your credentials have been recommended by the Admissions Office. Releasing of final lists is pending Admissions Board confirmation."`;
            } else if (db.applicant.examStatus === 'Entered') {
                statusItalic.innerHTML = `"Your entrance exam score of <strong>${db.applicant.examScore}%</strong> has been uploaded and is currently awaiting Board verification."`;
            } else if (db.applicant.paymentCompleted) {
                statusItalic.innerHTML = `"Application fee paid successfully. Your Entrance Examination is scheduled for July 15th at ICT Lab C. Download your slip below."`;
            } else {
                statusItalic.innerHTML = `"Please complete your Bio-data entry, upload the required credentials, and process the secure payment checkout to complete your application."`;
            }
        }

        // Action Buttons Setup
        const actionGrid = document.querySelector('.grid-cols-1.md:grid-cols-3');
        if (actionGrid) {
            const btns = actionGrid.children;

            // 1st button: Download Exam Slip or Bio-data Wizard
            if (!db.applicant.biodataCompleted) {
                btns[0].innerHTML = `
                    <div class="p-4 rounded-full bg-primary-container/20 text-primary-container mb-4">
                        <span class="material-symbols-outlined !text-3xl">edit_note</span>
                    </div>
                    <span class="font-headline-sm text-on-surface">Fill Bio-data Wizard</span>
                    <p class="text-body-sm text-text-secondary text-center mt-2 px-4">Complete the admissions bio-data steps and upload certificates.</p>
                `;
                btns[0].onclick = () => window.location.href = PAGES.biodata_wizard;
            } else {
                btns[0].innerHTML = `
                    <div class="p-4 rounded-full bg-tertiary/20 text-tertiary mb-4">
                        <span class="material-symbols-outlined !text-3xl">picture_as_pdf</span>
                    </div>
                    <span class="font-headline-sm text-on-surface">Download Exam Slip</span>
                    <p class="text-body-sm text-text-secondary text-center mt-2 px-4">Required for entry into the examination hall on July 15th.</p>
                `;
                btns[0].onclick = () => {
                    if (!db.applicant.paymentCompleted) {
                        alert('Please complete the application payment to download the examination slip.');
                    } else {
                        window.location.href = PAGES.exam_slip;
                    }
                };
            }

            // 2nd button: Secure Payment Checkout
            if (db.applicant.admissionStatus === 'Approved' && !db.applicant.acceptancePaid) {
                btns[1].innerHTML = `
                    <div class="p-4 rounded-full bg-primary-container/20 text-primary-container mb-4">
                        <span class="material-symbols-outlined !text-3xl">payments</span>
                    </div>
                    <span class="font-headline-sm text-on-surface">Pay Acceptance Fee</span>
                    <p class="text-body-sm text-text-secondary text-center mt-2 px-4">Process your NGN 50,000.00 acceptance fee secure checkout.</p>
                `;
                btns[1].onclick = () => {
                    window.location.href = PAGES.checkout + '?type=acceptance';
                };
            } else if (db.applicant.acceptancePaid) {
                btns[1].innerHTML = `
                    <div class="p-4 rounded-full bg-tertiary/20 text-tertiary mb-4">
                        <span class="material-symbols-outlined !text-3xl">receipt_long</span>
                    </div>
                    <span class="font-headline-sm text-on-surface">Receipts Explorer</span>
                    <p class="text-body-sm text-text-secondary text-center mt-2 px-4">Access and download your payment transaction records.</p>
                `;
                btns[1].onclick = () => {
                    const choice = confirm("Press OK to view Acceptance Fee Receipt, or Cancel to view Application Fee Receipt");
                    window.location.href = choice ? (PAGES.payment_receipt + '?type=acceptance') : (PAGES.payment_receipt + '?type=application');
                };
            } else if (!db.applicant.paymentCompleted) {
                btns[1].innerHTML = `
                    <div class="p-4 rounded-full bg-primary-container/20 text-primary-container mb-4">
                        <span class="material-symbols-outlined !text-3xl">payments</span>
                    </div>
                    <span class="font-headline-sm text-on-surface">Complete Payment</span>
                    <p class="text-body-sm text-text-secondary text-center mt-2 px-4">Process application fee of NGN 6,150.00 secure checkout.</p>
                `;
                btns[1].onclick = () => {
                    if (!db.applicant.biodataCompleted) {
                        alert('Please complete the Bio-data wizard first before making payment.');
                    } else {
                        window.location.href = PAGES.checkout;
                    }
                };
            } else {
                btns[1].innerHTML = `
                    <div class="p-4 rounded-full bg-tertiary/20 text-tertiary mb-4">
                        <span class="material-symbols-outlined !text-3xl">receipt_long</span>
                    </div>
                    <span class="font-headline-sm text-on-surface">View Paystack Receipt</span>
                    <p class="text-body-sm text-text-secondary text-center mt-2 px-4">Access and download your application fee transaction history.</p>
                `;
                btns[1].onclick = () => {
                    window.location.href = PAGES.payment_receipt + '?type=application';
                };
            }

            // 3rd button: Admission Letter (Locked / Unlocked based on status and acceptance fee)
            if (db.applicant.admissionStatus === 'Approved') {
                if (db.applicant.acceptancePaid) {
                    btns[2].className = "flex flex-col items-center justify-center p-stack-lg bg-tertiary-container/10 border border-tertiary/40 rounded-xl hover:bg-tertiary-container/20 transition-all duration-300 group cursor-pointer active:scale-[0.98]";
                    btns[2].innerHTML = `
                        <div class="p-4 rounded-full bg-tertiary/20 text-tertiary mb-4 group-hover:scale-110 transition-transform">
                            <span class="material-symbols-outlined !text-3xl">workspace_premium</span>
                        </div>
                        <span class="font-headline-sm text-on-surface">Admission Letter</span>
                        <div class="mt-2 px-3 py-1 bg-tertiary/30 rounded text-[10px] uppercase tracking-widest text-tertiary font-bold">
                            Offer Issued
                        </div>
                        <p class="text-body-sm text-text-secondary text-center mt-2 px-4">Congratulations! Download your official admission letter.</p>
                    `;
                    btns[2].onclick = () => { window.location.href = PAGES.admission_letter; };
                } else {
                    btns[2].className = "flex flex-col items-center justify-center p-stack-lg bg-surface-container-lowest border border-dashed border-outline-variant/60 rounded-xl hover:bg-surface-container-low transition-all cursor-pointer";
                    btns[2].innerHTML = `
                        <div class="p-4 rounded-full bg-surface-container/50 text-text-secondary mb-4">
                            <span class="material-symbols-outlined !text-3xl">lock</span>
                        </div>
                        <span class="font-headline-sm text-text-secondary">View Admission Status</span>
                        <div class="mt-2 px-3 py-1 bg-surface-container-highest rounded text-[10px] uppercase tracking-widest text-text-secondary font-bold">
                            Action Required
                        </div>
                        <p class="text-body-sm text-text-secondary text-center mt-2 px-4">You have a provisional offer! View status and pay Acceptance Fee.</p>
                    `;
                    btns[2].onclick = () => {
                        window.location.href = PAGES.admission_status;
                    };
                }
            } else {
                btns[2].className = "flex flex-col items-center justify-center p-stack-lg bg-surface-container-lowest border border-dashed border-outline-variant/60 rounded-xl cursor-not-allowed opacity-60";
                btns[2].innerHTML = `
                    <div class="p-4 rounded-full bg-surface-container/50 text-text-secondary mb-4">
                        <span class="material-symbols-outlined !text-3xl">lock</span>
                    </div>
                    <span class="font-headline-sm text-text-secondary">Admission Letter</span>
                    <div class="mt-2 px-3 py-1 bg-surface-container-highest rounded text-[10px] uppercase tracking-widest text-text-secondary font-bold">
                        Decision Pending
                    </div>
                    <p class="text-body-sm text-text-secondary text-center mt-2 px-4">This document will unlock once the admission committee reaches a verdict.</p>
                `;
                btns[2].onclick = () => {
                    alert('Admission letter is locked until your application has been Approved by the Admissions Board.');
                };
            }
        }
    }

    // 5d. BIO-DATA WIZARD
    if (pageName.includes('application_wizard_biodata.html')) {
        setupBiodataWizardFlow();
    }

    // 5e. PAYSTACK CHECKOUT
    if (pageName.includes('payment_checkout.html')) {
        setupPaystackCheckout();
    }

    // 5f. ADMIN REVIEW QUEUE (REGISTRAR)
    if (pageName.includes('admin_review.html')) {
        setupAdminReviewQueue();
    }

    // 5g. SCORE ENTRY & APPROVAL (ICT)
    if (pageName.includes('score_entry_approval.html')) {
        setupScoreEntryApproval();
    }

    // 5h. BOARD PANEL (DECISION PANEL)
    if (pageName.includes('board_panel.html')) {
        setupBoardPanel();
    }

    // 5i. HEAD OF ADMISSIONS DASHBOARD
    if (pageName.includes('head_admissions_dashboard.html')) {
        setupHeadAdmissionsDashboard();
    }

    // 5j. HEAD OF ICT DASHBOARD
    if (pageName.includes('head_ict_dashboard.html')) {
        setupHeadIctDashboard();
    }

    // 5k. ICT OFFICER PORTAL
    if (pageName.includes('ict_officer_dashboard.html')) {
        setupIctOfficerDashboard();
    }

    // 5l. PAYMENT RECEIPT
    if (pageName.includes('payment_receipt.html')) {
        setupPaymentReceipt();
    }
}

// --- 6. DETAILED INTERACTIVE INTERFACES ---

// 6a. BIODATA WIZARD FLOW (Cloudinary Upload Simulation)
function setupBiodataWizardFlow() {
    const wizardForm = document.querySelector('form');
    if (!wizardForm) return;

    const db = getDatabase();

    // We will dynamically manage steps 2, 3, 4, 5
    let currentStep = 2; // Step 2: Bio-data is initial

    // Store wizard answers in a temp object
    const wizardData = {
        fullname: db.applicant.name || '',
        email: db.applicant.email || '',
        dob: db.applicant.biodata?.dob || '',
        gender: db.applicant.biodata?.gender || '',
        state: db.applicant.biodata?.state || '',
        examBoard: db.applicant.biodata?.examBoard || 'WAEC',
        examYear: db.applicant.biodata?.examYear || '2024',
        examReg: db.applicant.biodata?.examReg || '',
        gradeEng: db.applicant.biodata?.grades?.english || 'C4',
        gradeMath: db.applicant.biodata?.grades?.math || 'B3',
        gradeBio: db.applicant.biodata?.grades?.biology || 'A1',
        gradeChem: db.applicant.biodata?.grades?.chemistry || 'B2',
        program: db.applicant.program || 'B.Sc. Nursing',
        ssceUrl: db.applicant.documents?.ssce || '',
        birthUrl: db.applicant.documents?.birth || ''
    };

    // Reference important nodes in the page
    const cardHeader = document.querySelector('.bg-surface-container-low h2');
    const cardSubtitle = document.querySelector('.bg-surface-container-low p');
    const footer = document.querySelector('.px-8.py-6.bg-surface-container-low');
    const prevBtn = footer.querySelector('button');
    const rightFooterGroup = footer.querySelector('.flex.items-center.gap-4');
    const progressText = rightFooterGroup.querySelector('span');
    const nextBtn = rightFooterGroup.querySelector('button');

    // Stepper updates
    function updateStepperUI(currentStepIndex) {
        const steps = document.querySelectorAll('.flex.items-center.gap-3');
        steps.forEach((stepNode, idx) => {
            if (idx === 0) return; // Step 1: Pay Fee is static

            const circle = stepNode.querySelector('.step-circle');
            const textLabel = stepNode.querySelector('.text-label-md');
            const titleLabel = stepNode.querySelector('span.font-headline-sm');
            const parentCol = stepNode.querySelector('.flex-col');

            // Clear status classes
            stepNode.classList.remove('step-completed', 'step-active', 'step-locked');
            circle.className = "step-circle w-10 h-10 rounded-full flex items-center justify-center shrink-0";
            circle.innerHTML = "";

            if (idx < currentStepIndex) {
                // Completed
                stepNode.classList.add('step-completed');
                circle.className += " bg-tertiary text-white";
                circle.innerHTML = `<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1; font-size: 20px;">check_circle</span>`;
                if (textLabel) textLabel.className = "text-label-md font-label-md text-tertiary uppercase tracking-widest";
                if (titleLabel) titleLabel.className = "text-on-surface font-headline-sm text-[16px] leading-tight";
                if (parentCol) parentCol.style.opacity = "1";
            } else if (idx === currentStepIndex) {
                // Active
                stepNode.classList.add('step-active');
                circle.className += " bg-primary-container text-white";
                circle.style.boxShadow = "0 0 0 4px rgba(114, 47, 55, 0.2)";
                circle.innerHTML = `<span class="font-headline-sm text-[16px]">0${idx + 1}</span>`;
                if (textLabel) textLabel.className = "text-label-md font-label-md text-primary uppercase tracking-widest";
                if (titleLabel) titleLabel.className = "text-white font-headline-sm text-[16px] leading-tight";
                if (parentCol) parentCol.style.opacity = "1";
            } else {
                // Locked
                stepNode.classList.add('step-locked');
                circle.className += " bg-surface-container border border-surface-variant text-text-secondary";
                circle.innerHTML = `<span class="material-symbols-outlined text-[20px]">lock</span>`;
                if (textLabel) textLabel.className = "text-label-md font-label-md text-text-secondary uppercase tracking-widest";
                if (titleLabel) titleLabel.className = "text-on-surface-variant font-headline-sm text-[16px] leading-tight";
                if (parentCol) parentCol.style.opacity = "0.6";
            }
        });
    }

    // Function to render step contents
    function renderStep() {
        // Update header & stepper UI
        updateStepperUI(currentStep - 1);

        if (currentStep === 2) {
            // Bio-data
            cardHeader.innerHTML = `<span class="material-symbols-outlined text-primary" style="font-variation-settings: 'FILL' 1;">person_pin</span> Personal Bio-data Information`;
            cardSubtitle.textContent = `Please ensure all information provided matches your official government identification documents.`;
            progressText.textContent = `Progress: 20% Completed`;
            nextBtn.innerHTML = `Save & Continue <span class="material-symbols-outlined">arrow_forward</span>`;

            wizardForm.innerHTML = `
                <div class="grid grid-cols-1 md:grid-cols-2 gap-x-gutter gap-y-stack-md">
                    <div class="md:col-span-2">
                        <label class="font-label-md text-label-md text-secondary uppercase mb-2 block">Full Legal Name</label>
                        <input id="wizard-fullname" class="w-full bg-background border border-outline-variant rounded-lg px-4 py-3 text-white font-body-md placeholder:text-surface-variant form-input-focus transition-all duration-200" placeholder="e.g. Jonathan Alexander Smith" type="text" value="${wizardData.fullname}"/>
                    </div>
                    <div class="md:col-span-2">
                        <label class="font-label-md text-label-md text-secondary uppercase mb-2 block">Primary Email Address</label>
                        <input id="wizard-email" class="w-full bg-background border border-outline-variant rounded-lg px-4 py-3 text-white font-body-md placeholder:text-surface-variant form-input-focus transition-all duration-200" placeholder="j.smith@example.com" type="email" value="${wizardData.email}"/>
                    </div>
                    <div>
                        <label class="font-label-md text-label-md text-secondary uppercase mb-2 block">Date of Birth</label>
                        <input id="wizard-dob" class="w-full bg-background border border-outline-variant rounded-lg px-4 py-3 text-white font-body-md form-input-focus transition-all duration-200" type="date" value="${wizardData.dob}"/>
                    </div>
                    <div>
                        <label class="font-label-md text-label-md text-secondary uppercase mb-2 block">Gender</label>
                        <select id="wizard-gender" class="w-full bg-background border border-outline-variant rounded-lg px-4 py-3 text-white font-body-md form-input-focus transition-all duration-200">
                            <option value="" disabled>Select Gender</option>
                            <option value="male" ${wizardData.gender === 'male' ? 'selected' : ''}>Male</option>
                            <option value="female" ${wizardData.gender === 'female' ? 'selected' : ''}>Female</option>
                            <option value="other" ${wizardData.gender === 'other' ? 'selected' : ''}>Other / Prefer not to say</option>
                        </select>
                    </div>
                    <div class="md:col-span-2">
                        <label class="font-label-md text-label-md text-secondary uppercase mb-2 block">State of Origin</label>
                        <input id="wizard-state" class="w-full bg-background border border-outline-variant rounded-lg px-4 py-3 text-white font-body-md placeholder:text-surface-variant form-input-focus transition-all duration-200" placeholder="Search or type state name" type="text" value="${wizardData.state}"/>
                    </div>
                </div>
            `;
        } else if (currentStep === 3) {
            // SSC Quals
            cardHeader.innerHTML = `<span class="material-symbols-outlined text-primary" style="font-variation-settings: 'FILL' 1;">assignment</span> O'Level SSCE Qualifications`;
            cardSubtitle.textContent = `Enter your secondary school certificate exam grades. Minimum of credit passes in Biology, Chemistry, English, and Maths is required.`;
            progressText.textContent = `Progress: 40% Completed`;
            nextBtn.innerHTML = `Save & Continue <span class="material-symbols-outlined">arrow_forward</span>`;

            wizardForm.innerHTML = `
                <div class="grid grid-cols-1 md:grid-cols-2 gap-x-gutter gap-y-stack-md">
                    <div>
                        <label class="font-label-md text-label-md text-secondary uppercase mb-2 block">Examination Board</label>
                        <select id="wizard-exam-board" class="w-full bg-background border border-outline-variant rounded-lg px-4 py-3 text-white font-body-md form-input-focus transition-all duration-200">
                            <option value="WAEC" ${wizardData.examBoard === 'WAEC' ? 'selected' : ''}>WAEC (West African Examinations Council)</option>
                            <option value="NECO" ${wizardData.examBoard === 'NECO' ? 'selected' : ''}>NECO (National Examinations Council)</option>
                            <option value="NABTEB" ${wizardData.examBoard === 'NABTEB' ? 'selected' : ''}>NABTEB</option>
                        </select>
                    </div>
                    <div>
                        <label class="font-label-md text-label-md text-secondary uppercase mb-2 block">Exam Year</label>
                        <input id="wizard-exam-year" class="w-full bg-background border border-outline-variant rounded-lg px-4 py-3 text-white font-body-md placeholder:text-surface-variant form-input-focus transition-all duration-200" placeholder="e.g. 2024" type="number" min="2010" max="2026" value="${wizardData.examYear}"/>
                    </div>
                    <div class="md:col-span-2">
                        <label class="font-label-md text-label-md text-secondary uppercase mb-2 block">Exam Registration Number</label>
                        <input id="wizard-exam-reg" class="w-full bg-background border border-outline-variant rounded-lg px-4 py-3 text-white font-body-md placeholder:text-surface-variant form-input-focus transition-all duration-200" placeholder="e.g. 4120392019" type="text" value="${wizardData.examReg}"/>
                    </div>
                    <div>
                        <label class="font-label-md text-label-md text-secondary uppercase mb-2 block">English Language Grade</label>
                        <select id="wizard-grade-eng" class="w-full bg-background border border-outline-variant rounded-lg px-4 py-3 text-white font-body-md form-input-focus transition-all duration-200">
                            <option value="A1" ${wizardData.gradeEng === 'A1' ? 'selected' : ''}>A1</option>
                            <option value="B2" ${wizardData.gradeEng === 'B2' ? 'selected' : ''}>B2</option>
                            <option value="B3" ${wizardData.gradeEng === 'B3' ? 'selected' : ''}>B3</option>
                            <option value="C4" ${wizardData.gradeEng === 'C4' ? 'selected' : ''}>C4 (Credit)</option>
                            <option value="C5" ${wizardData.gradeEng === 'C5' ? 'selected' : ''}>C5 (Credit)</option>
                            <option value="C6" ${wizardData.gradeEng === 'C6' ? 'selected' : ''}>C6 (Credit)</option>
                            <option value="D7" ${wizardData.gradeEng === 'D7' ? 'selected' : ''}>D7</option>
                            <option value="F9" ${wizardData.gradeEng === 'F9' ? 'selected' : ''}>F9</option>
                        </select>
                    </div>
                    <div>
                        <label class="font-label-md text-label-md text-secondary uppercase mb-2 block">Mathematics Grade</label>
                        <select id="wizard-grade-math" class="w-full bg-background border border-outline-variant rounded-lg px-4 py-3 text-white font-body-md form-input-focus transition-all duration-200">
                            <option value="A1" ${wizardData.gradeMath === 'A1' ? 'selected' : ''}>A1</option>
                            <option value="B2" ${wizardData.gradeMath === 'B2' ? 'selected' : ''}>B2</option>
                            <option value="B3" ${wizardData.gradeMath === 'B3' ? 'selected' : ''}>B3</option>
                            <option value="C4" ${wizardData.gradeMath === 'C4' ? 'selected' : ''}>C4 (Credit)</option>
                            <option value="C5" ${wizardData.gradeMath === 'C5' ? 'selected' : ''}>C5 (Credit)</option>
                            <option value="C6" ${wizardData.gradeMath === 'C6' ? 'selected' : ''}>C6 (Credit)</option>
                            <option value="D7" ${wizardData.gradeMath === 'D7' ? 'selected' : ''}>D7</option>
                            <option value="F9" ${wizardData.gradeMath === 'F9' ? 'selected' : ''}>F9</option>
                        </select>
                    </div>
                    <div>
                        <label class="font-label-md text-label-md text-secondary uppercase mb-2 block">Biology Grade</label>
                        <select id="wizard-grade-bio" class="w-full bg-background border border-outline-variant rounded-lg px-4 py-3 text-white font-body-md form-input-focus transition-all duration-200">
                            <option value="A1" ${wizardData.gradeBio === 'A1' ? 'selected' : ''}>A1</option>
                            <option value="B2" ${wizardData.gradeBio === 'B2' ? 'selected' : ''}>B2</option>
                            <option value="B3" ${wizardData.gradeBio === 'B3' ? 'selected' : ''}>B3</option>
                            <option value="C4" ${wizardData.gradeBio === 'C4' ? 'selected' : ''}>C4 (Credit)</option>
                            <option value="C5" ${wizardData.gradeBio === 'C5' ? 'selected' : ''}>C5 (Credit)</option>
                            <option value="C6" ${wizardData.gradeBio === 'C6' ? 'selected' : ''}>C6 (Credit)</option>
                            <option value="D7" ${wizardData.gradeBio === 'D7' ? 'selected' : ''}>D7</option>
                            <option value="F9" ${wizardData.gradeBio === 'F9' ? 'selected' : ''}>F9</option>
                        </select>
                    </div>
                    <div>
                        <label class="font-label-md text-label-md text-secondary uppercase mb-2 block">Chemistry Grade</label>
                        <select id="wizard-grade-chem" class="w-full bg-background border border-outline-variant rounded-lg px-4 py-3 text-white font-body-md form-input-focus transition-all duration-200">
                            <option value="A1" ${wizardData.gradeChem === 'A1' ? 'selected' : ''}>A1</option>
                            <option value="B2" ${wizardData.gradeChem === 'B2' ? 'selected' : ''}>B2</option>
                            <option value="B3" ${wizardData.gradeChem === 'B3' ? 'selected' : ''}>B3</option>
                            <option value="C4" ${wizardData.gradeChem === 'C4' ? 'selected' : ''}>C4 (Credit)</option>
                            <option value="C5" ${wizardData.gradeChem === 'C5' ? 'selected' : ''}>C5 (Credit)</option>
                            <option value="C6" ${wizardData.gradeChem === 'C6' ? 'selected' : ''}>C6 (Credit)</option>
                            <option value="D7" ${wizardData.gradeChem === 'D7' ? 'selected' : ''}>D7</option>
                            <option value="F9" ${wizardData.gradeChem === 'F9' ? 'selected' : ''}>F9</option>
                        </select>
                    </div>
                </div>
            `;
        } else if (currentStep === 4) {
            // Programme Selection
            cardHeader.innerHTML = `<span class="material-symbols-outlined text-primary" style="font-variation-settings: 'FILL' 1;">school</span> Academic Programme Selection`;
            cardSubtitle.textContent = `Select the health science program you wish to apply for at Remington College.`;
            progressText.textContent = `Progress: 60% Completed`;
            nextBtn.innerHTML = `Save & Continue <span class="material-symbols-outlined">arrow_forward</span>`;

            wizardForm.innerHTML = `
                <div class="space-y-6">
                    <div>
                        <label class="font-label-md text-label-md text-secondary uppercase mb-2 block">Select Faculty</label>
                        <select id="wizard-faculty" class="w-full bg-background border border-outline-variant rounded-lg px-4 py-3 text-white font-body-md form-input-focus transition-all duration-200">
                            <option value="medical-sciences" selected>Medical Sciences Faculty</option>
                        </select>
                    </div>
                    <div>
                        <label class="font-label-md text-label-md text-secondary uppercase mb-2 block">Preferred Academic Programme</label>
                        <select id="wizard-program" class="w-full bg-background border border-outline-variant rounded-lg px-4 py-3 text-white font-body-md form-input-focus transition-all duration-200">
                            <option value="" disabled>Select Programme</option>
                            <option value="B.Sc. Nursing" ${wizardData.program === 'B.Sc. Nursing' ? 'selected' : ''}>B.Sc. Nursing (Nursing Science)</option>
                            <option value="Medicine & Surgery" ${wizardData.program === 'Medicine & Surgery' ? 'selected' : ''}>MBBS Medicine & Surgery</option>
                            <option value="Pharmacy" ${wizardData.program === 'Pharmacy' ? 'selected' : ''}>Doctor of Pharmacy (Pharm.D)</option>
                            <option value="Medical Laboratory" ${wizardData.program === 'Medical Laboratory' ? 'selected' : ''}>B.Sc. Medical Laboratory Science</option>
                        </select>
                    </div>
                    <div class="p-4 bg-primary-container/10 border border-primary-container/20 rounded-lg">
                        <p class="text-body-sm text-on-primary-container">
                            Note: Admission into MBBS and Nursing Science is highly competitive and depends strictly on the UTME cut-off and our entrance examination results.
                        </p>
                    </div>
                </div>
            `;
        } else if (currentStep === 5) {
            // Upload & Review
            cardHeader.innerHTML = `<span class="material-symbols-outlined text-primary" style="font-variation-settings: 'FILL' 1;">rate_review</span> Review & Upload Credentials`;
            cardSubtitle.textContent = `Upload digital copies of your birth certificate and academic transcripts. These will be securely stored via Cloudinary Proxy.`;
            progressText.textContent = `Progress: 80% Completed`;
            nextBtn.innerHTML = `Submit Application <span class="material-symbols-outlined">check_circle</span>`;

            wizardForm.innerHTML = `
                <div class="space-y-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <!-- Upload SSCE -->
                        <div id="ssce-dropzone" class="border-2 border-dashed border-outline-variant/50 rounded-xl p-6 flex flex-col items-center justify-center text-center bg-background/50 hover:border-primary-container transition-all relative min-h-[160px]">
                            ${wizardData.ssceUrl ? `
                                <div class="flex flex-col items-center justify-center text-tertiary">
                                    <span class="material-symbols-outlined" style="font-size:32px; font-variation-settings: 'FILL' 1;">check_circle</span>
                                    <p class="text-xs font-bold mt-2">O'Level Certificate Uploaded</p>
                                    <p class="text-[10px] text-text-secondary mt-1 font-mono truncate max-w-[200px]">${wizardData.ssceUrl}</p>
                                </div>
                            ` : `
                                <span class="material-symbols-outlined text-primary text-4xl mb-2">upload_file</span>
                                <p class="text-white font-bold text-sm">O'Level SSCE Result Certificate</p>
                                <p class="text-xs text-text-secondary mt-1">Upload verified WAEC/NECO PDF or Image</p>
                                <input type="file" id="upload-ssce" class="absolute inset-0 opacity-0 cursor-pointer" />
                            `}
                        </div>
                        <!-- Upload Birth Certificate -->
                        <div id="birth-dropzone" class="border-2 border-dashed border-outline-variant/50 rounded-xl p-6 flex flex-col items-center justify-center text-center bg-background/50 hover:border-primary-container transition-all relative min-h-[160px]">
                            ${wizardData.birthUrl ? `
                                <div class="flex flex-col items-center justify-center text-tertiary">
                                    <span class="material-symbols-outlined" style="font-size:32px; font-variation-settings: 'FILL' 1;">check_circle</span>
                                    <p class="text-xs font-bold mt-2">Birth Certificate Uploaded</p>
                                    <p class="text-[10px] text-text-secondary mt-1 font-mono truncate max-w-[200px]">${wizardData.birthUrl}</p>
                                </div>
                            ` : `
                                <span class="material-symbols-outlined text-primary text-4xl mb-2">upload_file</span>
                                <p class="text-white font-bold text-sm">Birth Certificate / Age Declaration</p>
                                <p class="text-xs text-text-secondary mt-1">Upload official birth record certificate PDF</p>
                                <input type="file" id="upload-birth" class="absolute inset-0 opacity-0 cursor-pointer" />
                            `}
                        </div>
                    </div>
                    <div class="border-t border-outline-variant/30 pt-6">
                        <h4 class="font-headline-sm text-white mb-4">Application Summary Review</h4>
                        <table class="w-full text-left text-sm text-text-secondary border-collapse">
                            <tbody class="divide-y divide-outline-variant/30">
                                <tr>
                                    <td class="py-2 font-bold text-white w-1/3">Full Name:</td>
                                    <td id="summary-fullname" class="text-on-surface">${wizardData.fullname}</td>
                                </tr>
                                <tr>
                                    <td class="py-2 font-bold text-white">Programme:</td>
                                    <td id="summary-program" class="text-on-surface">${wizardData.program}</td>
                                </tr>
                                <tr>
                                    <td class="py-2 font-bold text-white">Exam Board & Reg:</td>
                                    <td id="summary-examboard" class="text-on-surface">${wizardData.examBoard} - Reg: ${wizardData.examReg || 'N/A'}</td>
                                </tr>
                                <tr>
                                    <td class="py-2 font-bold text-white">SSCE Grades:</td>
                                    <td id="summary-grades" class="text-on-surface">English: ${wizardData.gradeEng}, Maths: ${wizardData.gradeMath}, Biology: ${wizardData.gradeBio}, Chemistry: ${wizardData.gradeChem}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            `;

            // Re-bind file inputs upload simulator
            bindCloudinaryUploads();
        }
    }

    function saveCurrentStepData() {
        if (currentStep === 2) {
            const fullnameVal = document.getElementById('wizard-fullname').value;
            const emailVal = document.getElementById('wizard-email').value;
            const dobVal = document.getElementById('wizard-dob').value;
            const genderVal = document.getElementById('wizard-gender').value;
            const stateVal = document.getElementById('wizard-state').value;

            wizardData.fullname = fullnameVal;
            wizardData.email = emailVal;
            wizardData.dob = dobVal;
            wizardData.gender = genderVal;
            wizardData.state = stateVal;
        } else if (currentStep === 3) {
            wizardData.examBoard = document.getElementById('wizard-exam-board').value;
            wizardData.examYear = document.getElementById('wizard-exam-year').value;
            wizardData.examReg = document.getElementById('wizard-exam-reg').value;
            wizardData.gradeEng = document.getElementById('wizard-grade-eng').value;
            wizardData.gradeMath = document.getElementById('wizard-grade-math').value;
            wizardData.gradeBio = document.getElementById('wizard-grade-bio').value;
            wizardData.gradeChem = document.getElementById('wizard-grade-chem').value;
        } else if (currentStep === 4) {
            wizardData.program = document.getElementById('wizard-program').value;
        }
    }

    function bindCloudinaryUploads() {
        const ssceInput = document.getElementById('upload-ssce');
        const birthInput = document.getElementById('upload-birth');

        if (ssceInput) {
            ssceInput.addEventListener('change', (e) => handleMockUpload(e, 'ssce'));
        }
        if (birthInput) {
            birthInput.addEventListener('change', (e) => handleMockUpload(e, 'birth'));
        }
    }

    function handleMockUpload(e, docType) {
        const file = e.target.files[0];
        if (!file) return;

        const dropzone = document.getElementById(docType === 'ssce' ? 'ssce-dropzone' : 'birth-dropzone');
        dropzone.innerHTML = `
            <div class="flex flex-col items-center justify-center p-4 w-full">
                <span class="material-symbols-outlined text-primary animate-spin" style="font-size:32px;">sync</span>
                <p class="text-xs text-text-secondary mt-2">Uploading to Cloudinary Secure Proxy...</p>
                <div class="w-full bg-surface-container h-1.5 rounded-full overflow-hidden mt-3 max-w-[200px]">
                    <div id="cloudinary-${docType}-progress" class="bg-primary h-full" style="width: 0%"></div>
                </div>
            </div>
        `;

        let prog = 0;
        const interval = setInterval(() => {
            prog += 25;
            const pBar = document.getElementById(`cloudinary-${docType}-progress`);
            if (pBar) pBar.style.width = prog + '%';

            if (prog >= 100) {
                clearInterval(interval);
                const secureUrl = `https://res.cloudinary.com/remington/image/upload/v170381/${file.name.replace(/\s+/g, '_')}`;

                if (docType === 'ssce') {
                    wizardData.ssceUrl = secureUrl;
                } else {
                    wizardData.birthUrl = secureUrl;
                }

                dropzone.innerHTML = `
                    <div class="flex flex-col items-center justify-center p-4 text-tertiary">
                        <span class="material-symbols-outlined" style="font-size:32px; font-variation-settings: 'FILL' 1;">check_circle</span>
                        <p class="text-xs font-bold mt-2">${docType === 'ssce' ? "O'Level Certificate" : "Birth Certificate"} Uploaded</p>
                        <p class="text-[10px] text-text-secondary mt-1 font-mono truncate max-w-[200px]">${secureUrl}</p>
                    </div>
                `;

                // Save document in db state
                db.applicant.documents[docType] = secureUrl;
                db.applicant.documentsUploaded = true;
                saveDatabase(db);
            }
        }, 250);
    }

    // Button event listeners
    nextBtn.onclick = function () {
        saveCurrentStepData();

        if (currentStep === 2) {
            // Validation
            if (!wizardData.fullname || !wizardData.email) {
                alert('Please enter your name and email address.');
                return;
            }
            currentStep = 3;
            renderStep();
        } else if (currentStep === 3) {
            if (!wizardData.examReg) {
                alert('Please enter your O\'Level Registration Number.');
                return;
            }
            currentStep = 4;
            renderStep();
        } else if (currentStep === 4) {
            if (!wizardData.program) {
                alert('Please select your preferred academic program.');
                return;
            }
            currentStep = 5;
            renderStep();
        } else if (currentStep === 5) {
            // Final submission
            if (!wizardData.ssceUrl || !wizardData.birthUrl) {
                alert('Please upload both required documents.');
                return;
            }

            updateApplicantState({
                name: wizardData.fullname,
                email: wizardData.email,
                program: wizardData.program,
                biodataCompleted: true,
                biodata: {
                    dob: wizardData.dob,
                    gender: wizardData.gender,
                    state: wizardData.state,
                    examBoard: wizardData.examBoard,
                    examReg: wizardData.examReg,
                    grades: {
                        english: wizardData.gradeEng,
                        math: wizardData.gradeMath,
                        biology: wizardData.gradeBio,
                        chemistry: wizardData.gradeChem
                    },
                    submittedAt: new Date().toLocaleDateString()
                },
                admissionStatus: 'Review Pending'
            });

            addAuditLog('Bio-data wizard completed & submitted', wizardData.fullname);

            alert('Application Bio-data and credentials successfully saved. Redirecting to your dashboard to complete payment.');
            window.location.href = PAGES.applicant_dashboard;
        }
    };

    prevBtn.onclick = function () {
        if (currentStep > 2) {
            saveCurrentStepData();
            currentStep--;
            renderStep();
        } else {
            // Exit wizard
            window.location.href = PAGES.applicant_dashboard;
        }
    };

    // Render initial step
    renderStep();
}

// 6b. PAYSTACK CHECKOUT INTERFACE
function setupPaystackCheckout() {
    const cardInput = document.querySelector('input[placeholder="0000 0000 0000 0000"]');
    if (cardInput) {
        // Format card input
        cardInput.addEventListener('input', function (e) {
            let val = e.target.value.replace(/\D/g, '');
            let formatted = '';
            for (let i = 0; i < val.length && i < 16; i++) {
                if (i > 0 && i % 4 === 0) formatted += ' ';
                formatted += val[i];
            }
            e.target.value = formatted;
        });
    }

    const payBtn = document.querySelector('form button');
    if (payBtn) {
        payBtn.onclick = function (e) {
            e.preventDefault();

            // Show Loading Spinner
            const originalContent = payBtn.innerHTML;
            payBtn.disabled = true;
            payBtn.innerHTML = '<span class="material-symbols-outlined animate-spin" style="font-size:20px;">progress_activity</span> Simulating Paystack Gateway...';

            setTimeout(() => {
                // Trigger OTP Mock Modal
                const otpModal = document.createElement('div');
                otpModal.id = 'otp-modal';
                otpModal.className = 'fixed inset-0 bg-black/80 flex items-center justify-center z-[99999] p-4';
                otpModal.innerHTML = `
                    <div class="bg-white rounded-lg p-6 max-w-sm w-full text-slate-800 shadow-2xl">
                        <div class="flex items-center gap-3 mb-4">
                            <span class="material-symbols-outlined text-[#722F37] text-3xl">verified_user</span>
                            <div>
                                <h3 class="font-bold text-lg text-slate-900">Paystack 3D-Secure</h3>
                                <p class="text-xs text-slate-500">Transaction Authorization OTP</p>
                            </div>
                        </div>
                        <p class="text-xs text-slate-600 mb-4 leading-relaxed">
                            Enter the mock authentication PIN/OTP below to verify payment of <strong>₦6,150.00</strong> to Remington College.
                        </p>
                        <div class="space-y-4">
                            <input type="text" id="otp-input" class="w-full text-center tracking-[0.5em] font-bold text-lg border-slate-300 rounded focus:ring-1 focus:ring-[#722F37] focus:border-[#722F37]" placeholder="123456" maxlength="6">
                            <button id="otp-submit-btn" class="w-full bg-[#722F37] hover:brightness-110 text-white font-bold py-3 rounded">
                                Verify & Authorize
                            </button>
                            <p class="text-[10px] text-center text-slate-400">Use any 6-digit code or "123456" for instant success.</p>
                        </div>
                    </div>
                `;
                document.body.appendChild(otpModal);

                document.getElementById('otp-submit-btn').onclick = function () {
                    const otp = document.getElementById('otp-input').value;
                    if (otp.length < 4) {
                        alert('Please enter a valid OTP verification code.');
                        return;
                    }

                    const modalBody = document.querySelector('#otp-modal > div');
                    modalBody.innerHTML = `
                        <div class="flex flex-col items-center justify-center p-8 text-center">
                            <span class="material-symbols-outlined text-emerald-500 animate-bounce" style="font-size:48px;">check_circle</span>
                            <h3 class="font-bold text-xl text-slate-900 mt-4">Payment Successful!</h3>
                            <p class="text-xs text-slate-500 mt-2">Transaction reference reference PSTK-TX-${Math.floor(Math.random() * 10000000)}</p>
                            <p class="text-xs text-slate-400 mt-4">Auto-redirecting back to Remington Portal...</p>
                        </div>
                    `;

                    setTimeout(() => {
                        // Update state
                        updateApplicantState({
                            paymentCompleted: true,
                            paymentDetails: {
                                amount: 6150.00,
                                timestamp: new Date().toLocaleString(),
                                reference: 'PSTK-TX-' + Math.floor(Math.random() * 10000000)
                            }
                        });
                        addAuditLog('Application fee payment processed successfully', 'Paystack Gateway');

                        document.getElementById('otp-modal').remove();
                        window.location.href = PAGES.applicant_dashboard;
                    }, 2000);
                };
            }, 1200);
        };
    }
}

// 6c. ADMIN REVIEW QUEUE (REGISTRAR VIEW)
function setupAdminReviewQueue() {
    const db = getDatabase();

    // Sync review values with actual state
    const candidateName = document.querySelector('h3.text-text-primary');
    if (candidateName) candidateName.firstChild.textContent = db.applicant.name + ' ';

    const docList = document.querySelector('.custom-scrollbar');
    if (docList) {
        // Build document review item based on actual state
        docList.innerHTML = `
            <div class="p-4 rounded-lg bg-surface-container-highest border border-surface-variant flex items-center gap-4 transition-all hover:border-tertiary/30">
                <div class="w-10 h-10 rounded-lg ${db.applicant.biodataCompleted ? 'bg-tertiary/10 text-tertiary' : 'bg-slate-800 text-slate-400'} flex items-center justify-center">
                    <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">task_alt</span>
                </div>
                <div class="flex-1">
                    <p class="font-body-sm font-semibold text-text-primary">Bio-data Form</p>
                    <p class="text-[11px] ${db.applicant.biodataCompleted ? 'text-tertiary' : 'text-slate-500'}">
                        ${db.applicant.biodataCompleted ? 'Completed on ' + db.applicant.biodata.submittedAt : 'Not Submitted'}
                    </p>
                </div>
                <button class="text-text-secondary hover:text-text-primary" onclick="alert('GPA: ' + (getDatabase().applicant.biodata?.gpa || '3.82'))">
                    <span class="material-symbols-outlined text-[20px]">visibility</span>
                </button>
            </div>
            
            <div class="p-4 rounded-lg bg-surface-container-highest border border-surface-variant flex items-center gap-4 transition-all hover:border-tertiary/30">
                <div class="w-10 h-10 rounded-lg ${db.applicant.documentsUploaded ? 'bg-tertiary/10 text-tertiary' : 'bg-slate-800 text-slate-400'} flex items-center justify-center">
                    <span class="material-symbols-outlined">description</span>
                </div>
                <div class="flex-1">
                    <p class="font-body-sm font-semibold text-text-primary">SSCE Certificate</p>
                    <p class="text-[11px] ${db.applicant.documentsUploaded ? 'text-tertiary' : 'text-slate-500'}">
                        ${db.applicant.documentsUploaded ? 'Cloudinary Verified' : 'Awaiting Upload'}
                    </p>
                </div>
                <button class="text-text-secondary hover:text-text-primary" onclick="alert('Viewing secure link: ' + (getDatabase().applicant.documents?.document || 'N/A'))">
                    <span class="material-symbols-outlined text-[20px]">visibility</span>
                </button>
            </div>
            
            <div class="p-4 rounded-lg bg-surface-container-highest border border-surface-variant flex items-center gap-4 transition-all hover:border-tertiary/30">
                <div class="w-10 h-10 rounded-lg ${db.applicant.paymentCompleted ? 'bg-tertiary/10 text-tertiary' : 'bg-slate-800 text-slate-400'} flex items-center justify-center">
                    <span class="material-symbols-outlined">receipt_long</span>
                </div>
                <div class="flex-1">
                    <p class="font-body-sm font-semibold text-text-primary">Paystack Application Fee</p>
                    <p class="text-[11px] ${db.applicant.paymentCompleted ? 'text-tertiary' : 'text-slate-500'}">
                        ${db.applicant.paymentCompleted ? 'Paid ₦6,150' : 'Awaiting Payment'}
                    </p>
                </div>
                <button class="text-text-secondary hover:text-text-primary" onclick="alert('Payment Ref: ' + (getDatabase().applicant.paymentDetails?.reference || 'N/A'))">
                    <span class="material-symbols-outlined text-[20px]">visibility</span>
                </button>
            </div>
        `;
    }

    // Action buttons implementation (Recommend for Admission)
    const approveBtn = document.querySelector('button.bg-primary-container');
    if (approveBtn) {
        approveBtn.onclick = function () {
            const remarks = document.getElementById('verification-notes').value || 'All credentials match regulatory guidelines.';

            updateApplicantState({
                admissionStatus: 'Recommended',
                notes: remarks
            });

            addAuditLog('Application reviewed and recommended for Board selection', 'Registrar Sarah Vance');

            alert('John Doe\'s application has been successfully recommended to the Admissions Board.');
            window.location.href = PAGES.board_panel;
        };
    }
}

// 6d. SCORE ENTRY & APPROVAL (Maker-Checker Flow)
function setupScoreEntryApproval() {
    const db = getDatabase();
    const tableBody = document.querySelector('tbody');
    if (!tableBody) return;

    // Function to re-render scores table
    const renderTable = () => {
        // John Doe Row
        let johnDoeRow = `
            <tr class="hover:bg-surface-container-low transition-colors group">
                <td class="px-6 py-4 font-mono text-sm text-text-secondary">${db.applicant.id}</td>
                <td class="px-6 py-4">
                    <div class="flex items-center gap-3">
                        <div class="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-xs font-bold text-primary">JD</div>
                        <span class="font-semibold text-text-primary">${db.applicant.name}</span>
                    </div>
                </td>
                <td class="px-6 py-4 text-text-secondary">${db.applicant.program}</td>
                <td class="px-6 py-4">
                    ${db.applicant.examStatus === 'Pending' ? `
                        <input id="score-input-jd" class="w-16 bg-surface-container-highest border border-surface-variant rounded px-2 py-1 text-center font-bold text-text-primary focus:border-primary focus:ring-0" type="number" placeholder="--" min="0" max="100"/>
                    ` : `
                        <span class="font-bold ${db.applicant.examStatus === 'Approved' ? 'text-tertiary' : 'text-primary'}">${db.applicant.examScore || '--'}</span>
                    `}
                </td>
                <td class="px-6 py-4">
                    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${db.applicant.examStatus === 'Approved' ? 'bg-tertiary-container/30 text-tertiary' :
                (db.applicant.examStatus === 'Entered' ? 'bg-[#3c4a5e] text-secondary' : 'bg-surface-container-highest text-text-secondary border border-surface-variant')
            }">
                        <span class="w-1.5 h-1.5 rounded-full ${db.applicant.examStatus === 'Approved' ? 'bg-tertiary' : (db.applicant.examStatus === 'Entered' ? 'bg-secondary animate-pulse' : 'bg-slate-500')}"></span>
                        ${db.applicant.examStatus === 'Pending' ? 'Pending Entry' : 'Entered - ' + db.applicant.examStatus}
                    </span>
                </td>
                <td class="px-6 py-4 text-right">
                    ${db.applicant.examStatus === 'Pending' ? `
                        <button class="text-primary hover:underline text-sm font-bold" onclick="submitScoreJD()">Submit Score</button>
                    ` : (db.applicant.examStatus === 'Entered' ? `
                        <button class="text-tertiary hover:underline text-sm font-bold" onclick="approveScoreJD()">Verify/Approve</button>
                    ` : `
                        <span class="material-symbols-outlined text-tertiary">verified</span>
                    `)}
                </td>
            </tr>
        `;

        // Other pre-seeded candidates
        let otherRows = db.otherApplicants.map(app => `
            <tr class="hover:bg-surface-container-low transition-colors">
                <td class="px-6 py-4 font-mono text-sm text-text-secondary">${app.id}</td>
                <td class="px-6 py-4">
                    <div class="flex items-center gap-3">
                        <div class="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center text-xs font-bold text-on-surface-variant">${app.name.split(' ').map(n => n[0]).join('')}</div>
                        <span class="font-semibold text-text-primary">${app.name}</span>
                    </div>
                </td>
                <td class="px-6 py-4 text-text-secondary">${app.program}</td>
                <td class="px-6 py-4">
                    <span class="font-bold ${app.examStatus === 'Approved' ? 'text-tertiary' : 'text-primary'}">${app.examScore}</span>
                </td>
                <td class="px-6 py-4">
                    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${app.examStatus === 'Approved' ? 'bg-tertiary-container/30 text-tertiary' : 'bg-[#3c4a5e] text-secondary'
            }">
                        <span class="w-1.5 h-1.5 rounded-full ${app.examStatus === 'Approved' ? 'bg-tertiary' : 'bg-secondary animate-pulse'}"></span>
                        ${app.examStatus === 'Approved' ? 'Approved & Published' : 'Entered - Awaiting Approval'}
                    </span>
                </td>
                <td class="px-6 py-4 text-right">
                    ${app.examStatus === 'Approved' ? `
                        <span class="material-symbols-outlined text-tertiary">verified</span>
                    ` : `
                        <button class="text-tertiary hover:underline text-sm font-bold" onclick="approveOtherScore('${app.id}')">Verify/Approve</button>
                    `}
                </td>
            </tr>
        `).join('');

        tableBody.innerHTML = johnDoeRow + otherRows;
    };

    renderTable();

    // Exposed trigger handlers
    window.submitScoreJD = function () {
        const inputVal = document.getElementById('score-input-jd').value;
        if (!inputVal || inputVal < 0 || inputVal > 100) {
            alert('Please enter a valid examination score between 0 and 100.');
            return;
        }

        updateApplicantState({
            examScore: parseFloat(inputVal),
            examStatus: 'Entered'
        });
        addAuditLog(`Exam score ${inputVal}% submitted (Maker Action)`, 'ICT Officer Alan Turing');

        db.applicant.examScore = parseFloat(inputVal);
        db.applicant.examStatus = 'Entered';

        alert('Score entered successfully. Status is now Awaiting Approval (Checker Action).');
        renderTable();
    };

    window.approveScoreJD = function () {
        updateApplicantState({
            examStatus: 'Approved',
            admissionStatus: 'Recommended'
        });
        addAuditLog(`Exam score verified & published (Checker Action)`, 'Admissions Registrar');

        db.applicant.examStatus = 'Approved';
        db.applicant.admissionStatus = 'Recommended';

        alert('Exam score approved and published successfully.');
        renderTable();
    };

    window.approveOtherScore = function (id) {
        db.otherApplicants.forEach(app => {
            if (app.id === id) {
                app.examStatus = 'Approved';
            }
        });
        saveDatabase(db);
        alert('Score approved for candidate ' + id);
        renderTable();
    };

    // Bulk approve button
    const bulkAppBtn = document.querySelector('.wine-red-btn');
    if (bulkAppBtn && bulkAppBtn.textContent.includes('Batch Approve')) {
        bulkAppBtn.onclick = function () {
            db.applicant.examStatus = 'Approved';
            db.otherApplicants.forEach(app => app.examStatus = 'Approved');
            saveDatabase(db);
            alert('Batch Approved: All pending exam scores have been verified and published.');
            renderTable();
        };
    }
}

// 6e. BOARD ADMISSION DECISION PANEL
function setupBoardPanel() {
    const db = getDatabase();
    const tableBody = document.querySelector('tbody');
    if (!tableBody) return;

    // Render interactive board rows
    const renderTable = () => {
        let johnDoeRow = `
            <tr class="hover:bg-surface-container hover:bg-opacity-50 transition-colors group">
                <td class="p-4">
                    <input type="checkbox" class="candidate-checkbox w-4 h-4 rounded-sm bg-surface-container-lowest border-surface-container-highest text-primary-container focus:ring-primary/20 cursor-pointer" data-id="john-doe-cb"/>
                </td>
                <td class="p-4 font-mono text-sm text-text-secondary">${db.applicant.id}</td>
                <td class="p-4">
                    <div class="flex items-center gap-3">
                        <div class="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center text-primary font-bold text-xs border border-primary/20">JD</div>
                        <div>
                            <p class="font-medium text-text-primary leading-none mb-1">${db.applicant.name}</p>
                            <p class="text-[11px] text-text-secondary">${db.applicant.email}</p>
                        </div>
                    </div>
                </td>
                <td class="p-4">
                    <span class="px-2 py-1 bg-surface-container-highest text-[11px] font-bold uppercase rounded border border-surface-container-highest text-text-secondary">${db.applicant.program}</span>
                </td>
                <td class="p-4">
                    <div class="flex items-center gap-2">
                        <span class="text-lg font-bold text-primary">${db.applicant.examScore || 'N/A'}</span>
                        ${db.applicant.examScore >= 80 ? '<span class="material-symbols-outlined text-primary text-sm">verified</span>' : ''}
                    </div>
                </td>
                <td class="p-4">
                    <div class="flex items-center gap-1.5 ${db.applicant.biodataCompleted && db.applicant.documentsUploaded ? 'text-tertiary' : 'text-error'}">
                        <span class="material-symbols-outlined text-sm" style="font-variation-settings: 'FILL' 1;">
                            ${db.applicant.biodataCompleted && db.applicant.documentsUploaded ? 'check_circle' : 'cancel'}
                        </span>
                        <span class="text-xs font-semibold">${db.applicant.biodataCompleted && db.applicant.documentsUploaded ? 'Fully Verified' : 'Awaiting Review'}</span>
                    </div>
                </td>
                <td class="p-4" id="john-doe-rec-cell">
                    <div class="flex items-center gap-2 bg-tertiary-container/20 border border-tertiary-container/30 px-3 py-1.5 rounded-full w-fit">
                        <span class="w-1.5 h-1.5 rounded-full ${db.applicant.admissionStatus === 'Approved' ? 'bg-tertiary' : 'bg-secondary animate-pulse'}"></span>
                        <span class="text-xs font-bold ${db.applicant.admissionStatus === 'Approved' ? 'text-tertiary' : 'text-on-secondary-container'}">
                            ${db.applicant.admissionStatus === 'Approved' ? 'Admitted & Published' : 'Recommended: Review Pending'}
                        </span>
                    </div>
                </td>
            </tr>
        `;

        let otherRows = db.otherApplicants.map(app => `
            <tr class="hover:bg-surface-container hover:bg-opacity-50 transition-colors group">
                <td class="p-4">
                    <input type="checkbox" class="candidate-checkbox w-4 h-4 rounded-sm bg-surface-container-lowest border-surface-container-highest text-primary-container focus:ring-primary/20 cursor-pointer" data-id="${app.id}"/>
                </td>
                <td class="p-4 font-mono text-sm text-text-secondary">${app.id}</td>
                <td class="p-4">
                    <div class="flex items-center gap-3">
                        <div class="w-9 h-9 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container font-bold text-xs border border-outline/20">
                            ${app.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                            <p class="font-medium text-text-primary leading-none mb-1">${app.name}</p>
                            <p class="text-[11px] text-text-secondary">${app.name.toLowerCase().replace(/\s+/g, '')}@example.com</p>
                        </div>
                    </div>
                </td>
                <td class="p-4">
                    <span class="px-2 py-1 bg-surface-container-highest text-[11px] font-bold uppercase rounded border border-surface-container-highest text-text-secondary">${app.program}</span>
                </td>
                <td class="p-4">
                    <div class="flex items-center gap-2">
                        <span class="text-lg font-bold text-text-primary">${app.examScore}</span>
                    </div>
                </td>
                <td class="p-4">
                    <div class="flex items-center gap-1.5 ${app.verified ? 'text-tertiary' : 'text-error'}">
                        <span class="material-symbols-outlined text-sm" style="font-variation-settings: 'FILL' 1;">
                            ${app.verified ? 'check_circle' : 'error'}
                        </span>
                        <span class="text-xs font-semibold">${app.verified ? 'Fully Verified' : 'Document Mismatch'}</span>
                    </div>
                </td>
                <td class="p-4">
                    <div class="flex items-center gap-2 ${app.admissionStatus === 'Recommended' ? 'bg-tertiary-container/20 border border-tertiary-container/30 text-tertiary' :
                (app.admissionStatus === 'Approved' ? 'bg-tertiary-container/30 text-tertiary' : 'bg-error-container/20 border border-error-container/30 text-error')
            } px-3 py-1.5 rounded-full w-fit">
                        <span class="w-1.5 h-1.5 rounded-full ${app.admissionStatus === 'Approved' ? 'bg-tertiary' : (app.admissionStatus === 'Rejected' ? 'bg-error' : 'bg-secondary animate-pulse')}"></span>
                        <span class="text-xs font-bold">${app.admissionStatus === 'Approved' ? 'Admitted & Published' : app.admissionStatus}</span>
                    </div>
                </td>
            </tr>
        `).join('');

        tableBody.innerHTML = johnDoeRow + otherRows;

        // Re-bind listeners for checkboxes
        const checkboxes = document.querySelectorAll('.candidate-checkbox');
        const selectAll = document.getElementById('select-all');
        const actionBar = document.getElementById('sticky-action-bar');
        const selectionCountEl = document.getElementById('selection-count');

        const updateActionBar = () => {
            const checkedCount = Array.from(checkboxes).filter(cb => cb.checked).length;
            if (checkedCount > 0) {
                actionBar.className = "fixed bottom-0 left-sidebar-width right-0 bg-surface-elevated border-t-2 border-primary-container p-6 shadow-[0_-10px_30px_rgba(0,0,0,0.5)] z-50 transition-all duration-300 decision-bar-active";
                selectionCountEl.textContent = checkedCount;
            } else {
                actionBar.className = "fixed bottom-0 left-sidebar-width right-0 bg-surface-elevated border-t-2 border-primary-container p-6 shadow-[0_-10px_30px_rgba(0,0,0,0.5)] z-50 transition-all duration-300 decision-bar-hidden";
            }
        };

        if (selectAll) {
            selectAll.checked = false;
            selectAll.addEventListener('change', (e) => {
                checkboxes.forEach(cb => cb.checked = e.target.checked);
                updateActionBar();
            });
        }

        checkboxes.forEach(cb => {
            cb.addEventListener('change', () => {
                updateActionBar();
                const allChecked = Array.from(checkboxes).every(cb => cb.checked);
                if (selectAll) selectAll.checked = allChecked;
            });
        });
    };

    renderTable();

    // Setup action buttons in the sticky bottom panel
    const btnApprove = document.getElementById('btn-approve');
    const btnDecline = document.getElementById('btn-decline');

    if (btnApprove) {
        btnApprove.onclick = function () {
            const remarks = document.querySelector('textarea').value || 'Approved for intake cycle 2026/2027.';

            // Apply approval to selected checkboxes
            const selectedBoxes = document.querySelectorAll('.candidate-checkbox:checked');
            selectedBoxes.forEach(cb => {
                const idAttr = cb.getAttribute('data-id');
                if (idAttr === 'john-doe-cb') {
                    updateApplicantState({
                        admissionStatus: 'Approved',
                        notes: remarks
                    });
                    addAuditLog('Board approved application admission', 'Admissions Board Chairman');
                } else {
                    db.otherApplicants.forEach(app => {
                        if (app.id === idAttr) {
                            app.admissionStatus = 'Approved';
                        }
                    });
                }
            });

            saveDatabase(db);
            alert('Approved: Selected candidate(s) successfully admitted and notifications triggered.');
            renderTable();
        };
    }

    if (btnDecline) {
        btnDecline.onclick = function () {
            if (confirm('Are you sure you want to decline the selected candidate(s)?')) {
                const selectedBoxes = document.querySelectorAll('.candidate-checkbox:checked');
                selectedBoxes.forEach(cb => {
                    const idAttr = cb.getAttribute('data-id');
                    if (idAttr === 'john-doe-cb') {
                        updateApplicantState({
                            admissionStatus: 'Rejected'
                        });
                        addAuditLog('Board rejected application', 'Admissions Board Chairman');
                    } else {
                        db.otherApplicants.forEach(app => {
                            if (app.id === idAttr) {
                                app.admissionStatus = 'Rejected';
                            }
                        });
                    }
                });

                saveDatabase(db);
                alert('Rejected: Decision recorded in system log.');
                renderTable();
            }
        };
    }
}

// 6i. HEAD OF ADMISSIONS DASHBOARD
function setupHeadAdmissionsDashboard() {
    const db = getDatabase();
    // Initialize settings if they don't exist
    if (!db.settings.cycle) {
        db.settings.cycle = {
            session: '2026/2027',
            capacity: 250,
            deadline: '2026-07-10',
            open: true
        };
        saveDatabase(db);
    }

    const sessionInput = document.getElementById('cycle-session');
    const capacityInput = document.getElementById('cycle-capacity');
    const deadlineInput = document.getElementById('cycle-deadline');
    const statusToggle = document.getElementById('window-status-toggle');
    const saveBtn = document.getElementById('save-cycle-btn');
    const statusBadge = document.getElementById('window-status-badge');
    const capacityVal = document.getElementById('cycle-capacity-val');
    const completedCount = document.getElementById('completed-apps-count');
    const recsBadge = document.getElementById('recs-badge');

    // Populate values
    if (sessionInput) sessionInput.value = db.settings.cycle.session;
    if (capacityInput) capacityInput.value = db.settings.cycle.capacity;
    if (deadlineInput) deadlineInput.value = db.settings.cycle.deadline;
    if (statusToggle) statusToggle.checked = db.settings.cycle.open;
    if (capacityVal) capacityVal.textContent = db.settings.cycle.capacity;

    // Count completed apps in DB
    let completed = 0;
    if (db.applicant.paymentCompleted) completed++;
    db.otherApplicants.forEach(app => {
        if (app.verified) completed++;
    });
    if (completedCount) completedCount.textContent = completed;

    function updateStatusUI(isOpen) {
        if (!statusBadge) return;
        if (isOpen) {
            statusBadge.className = 'bg-tertiary/20 text-tertiary text-xs px-2.5 py-1 rounded-full border border-tertiary/30 flex items-center gap-1.5 font-semibold';
            statusBadge.innerHTML = '<span class="w-2 h-2 rounded-full bg-tertiary"></span> Active (Accepting Applications)';
        } else {
            statusBadge.className = 'bg-error/20 text-error text-xs px-2.5 py-1 rounded-full border border-error/30 flex items-center gap-1.5 font-semibold';
            statusBadge.innerHTML = '<span class="w-2 h-2 rounded-full bg-error"></span> Closed (Registration Inactive)';
        }
    }

    if (statusToggle) {
        updateStatusUI(statusToggle.checked);
        statusToggle.onchange = function () {
            const freshDb = getDatabase();
            freshDb.settings.cycle.open = statusToggle.checked;
            saveDatabase(freshDb);
            updateStatusUI(statusToggle.checked);
            addAuditLog(`Application window status toggled to ${statusToggle.checked ? 'OPEN' : 'CLOSED'}`, 'Head of Admissions');
        };
    }

    if (saveBtn) {
        saveBtn.onclick = function () {
            const freshDb = getDatabase();
            freshDb.settings.cycle.session = sessionInput.value;
            freshDb.settings.cycle.capacity = parseInt(capacityInput.value) || 250;
            freshDb.settings.cycle.deadline = deadlineInput.value;
            saveDatabase(freshDb);

            if (capacityVal) capacityVal.textContent = freshDb.settings.cycle.capacity;
            addAuditLog(`Updated academic cycle parameters (Session: ${sessionInput.value}, Capacity: ${capacityInput.value})`, 'Head of Admissions');
            alert('Cycle parameters saved successfully.');
        };
    }

    // Render Recommended candidates checker queue
    function renderApprovalQueue() {
        const freshDb = getDatabase();
        const tbody = document.getElementById('admissions-approval-table');
        if (!tbody) return;
        tbody.innerHTML = '';

        let candidates = [];
        if (freshDb.applicant.admissionStatus === 'Recommended') {
            candidates.push({ ...freshDb.applicant, isPrimary: true });
        }
        freshDb.otherApplicants.forEach(app => {
            if (app.admissionStatus === 'Recommended') {
                candidates.push({ ...app, isPrimary: false });
            }
        });

        // Update badge count
        if (recsBadge) {
            if (candidates.length > 0) {
                recsBadge.textContent = candidates.length;
                recsBadge.classList.remove('hidden');
            } else {
                recsBadge.classList.add('hidden');
            }
        }

        if (candidates.length === 0) {
            tbody.innerHTML = `
            <tr>
                <td colspan="7" class="py-8 text-center text-text-secondary">
                    <span class="material-symbols-outlined text-4xl mb-2">check_circle</span>
                    <p>No recommended admissions awaiting board review at this time.</p>
                </td>
            </tr>
        `;
            return;
        }

        candidates.forEach(c => {
            const tr = document.createElement('tr');
            tr.className = 'border-b border-outline-variant/40 hover:bg-surface-container-high/30 transition-all';
            tr.innerHTML = `
            <td class="py-4 px-4 font-mono">${c.id}</td>
            <td class="py-4 px-4 font-semibold text-white">${c.name}</td>
            <td class="py-4 px-4">${c.program || 'B.Sc. Nursing'}</td>
            <td class="py-4 px-4 font-bold text-primary">${c.examScore}%</td>
            <td class="py-4 px-4">
                <span class="bg-tertiary/20 text-tertiary text-xs px-2 py-0.5 rounded-full font-semibold border border-tertiary/30">Verified</span>
            </td>
            <td class="py-4 px-4 text-xs text-text-secondary">Recommended by Officer</td>
            <td class="py-4 px-4 text-right space-x-2">
                <button class="bg-tertiary text-background text-xs font-bold px-3 py-1.5 rounded hover:brightness-110 active:scale-95 transition-all approve-cand-btn" data-id="${c.id}" data-primary="${c.isPrimary}">
                    Approve
                </button>
                <button class="bg-error text-background text-xs font-bold px-3 py-1.5 rounded hover:brightness-110 active:scale-95 transition-all reject-cand-btn" data-id="${c.id}" data-primary="${c.isPrimary}">
                    Reject
                </button>
            </td>
        `;
            tbody.appendChild(tr);
        });

        // Action listeners
        document.querySelectorAll('.approve-cand-btn').forEach(btn => {
            btn.onclick = function () {
                const id = btn.getAttribute('data-id');
                const isPrimary = btn.getAttribute('data-primary') === 'true';

                if (isPrimary) {
                    updateApplicantState({ admissionStatus: 'Approved' });
                    addAuditLog('Board granted final admission approval', 'Head of Admissions');
                } else {
                    const localDb = getDatabase();
                    localDb.otherApplicants.forEach(app => {
                        if (app.id === id) {
                            app.admissionStatus = 'Approved';
                        }
                    });
                    saveDatabase(localDb);
                }
                alert(`Admission for candidate ${id} has been formally APPROVED.`);
                renderApprovalQueue();
            };
        });

        document.querySelectorAll('.reject-cand-btn').forEach(btn => {
            btn.onclick = function () {
                const id = btn.getAttribute('data-id');
                const isPrimary = btn.getAttribute('data-primary') === 'true';

                if (confirm(`Are you sure you want to decline admission for candidate ${id}?`)) {
                    if (isPrimary) {
                        updateApplicantState({ admissionStatus: 'Rejected' });
                        addAuditLog('Board rejected admission recommendation', 'Head of Admissions');
                    } else {
                        const localDb = getDatabase();
                        localDb.otherApplicants.forEach(app => {
                            if (app.id === id) {
                                app.admissionStatus = 'Rejected';
                            }
                        });
                        saveDatabase(localDb);
                    }
                    alert(`Admission recommendation for candidate ${id} has been REJECTED.`);
                    renderApprovalQueue();
                }
            };
        });
    }

    renderApprovalQueue();
}

// 6j. HEAD OF ICT DASHBOARD
function setupHeadIctDashboard() {
    const db = getDatabase();
    // Initialize dynamic lists if not present
    if (!db.reconciliationAlerts) {
        db.reconciliationAlerts = 0;
        db.duplicatePayments = [
            { id: 'RC-2026-8812', name: 'Frank Nwosu', category: 'Application Fee', ref1: 'PAY-881902', ref2: 'PAY-881909', amount: '₦25,000', status: 'Pending' },
            { id: 'RC-2026-5541', name: 'Habiba Bello', category: 'Application Fee', ref1: 'PAY-412209', ref2: 'PAY-412234', amount: '₦25,000', status: 'Pending' }
        ];
        db.webhookStream = [
            { time: new Date().toLocaleTimeString(), event: 'charge.success', status: 'VALID', payload: '{"ref":"PAY-19283","email":"j.doe@example.com"}', ip: '52.31.228.18', ledger: 'Success' },
            { time: new Date(Date.now() - 300000).toLocaleTimeString(), event: 'charge.success', status: 'VALID', payload: '{"ref":"PAY-881902","email":"f.nwosu@example.com"}', ip: '52.31.228.18', ledger: 'Success' },
            { time: new Date(Date.now() - 600000).toLocaleTimeString(), event: 'charge.success', status: 'INVALID_SIGNATURE', payload: '{"ref":"BAD-HMAC-REF","email":"attacker@evil.com"}', ip: '198.51.100.42', ledger: 'Blocked' },
            { time: new Date(Date.now() - 900000).toLocaleTimeString(), event: 'charge.success', status: 'VALID', payload: '{"ref":"PAY-881909","email":"f.nwosu@example.com"}', ip: '52.31.228.18', ledger: 'Ignored (Duplicate)' }
        ];
        saveDatabase(db);
    }

    const runSyncBtn = document.getElementById('run-reconciliation-btn');
    const alertCount = document.getElementById('reconciliation-alert-count');
    const dupsBadge = document.getElementById('duplicates-badge');

    if (alertCount) alertCount.textContent = db.reconciliationAlerts;

    // Render payment reconciliation table
    function renderReconciliationTable() {
        const freshDb = getDatabase();
        const tbody = document.getElementById('reconciliation-table-body');
        if (!tbody) return;
        tbody.innerHTML = '';

        const transactions = [
            { id: 'TX-9982', name: freshDb.applicant.name, category: 'Application Fee', ref: freshDb.applicant.paymentDetails?.reference || 'PAY-WAITING', amount: '₦6,150', status: freshDb.applicant.paymentCompleted ? 'Verified' : 'Pending', date: '2026-06-30' }
        ];

        freshDb.otherApplicants.forEach((app, idx) => {
            transactions.push({
                id: 'TX-100' + idx,
                name: app.name,
                category: 'Application Fee',
                ref: app.paymentDetails?.reference || 'PAY-MOCK-' + idx,
                amount: '₦6,150',
                status: 'Verified',
                date: '2026-06-29'
            });
        });

        transactions.forEach(tx => {
            const tr = document.createElement('tr');
            tr.className = 'border-b border-outline-variant/40 hover:bg-surface-container-high/30';
            tr.innerHTML = `
            <td class="py-4 px-4 font-mono font-bold text-white">${tx.id}</td>
            <td class="py-4 px-4">${tx.name}</td>
            <td class="py-4 px-4 text-xs font-semibold text-text-secondary">${tx.category}</td>
            <td class="py-4 px-4 font-mono text-xs">${tx.ref}</td>
            <td class="py-4 px-4 font-bold text-white">${tx.amount}</td>
            <td class="py-4 px-4">
                <span class="px-2.5 py-1 rounded-full text-xs font-bold ${tx.status === 'Verified' ? 'bg-tertiary/20 text-tertiary border border-tertiary/30' : 'bg-primary/20 text-primary border border-primary/30'}">
                    ${tx.status}
                </span>
            </td>
            <td class="py-4 px-4 text-xs text-text-secondary">${tx.date}</td>
        `;
            tbody.appendChild(tr);
        });
    }

    // Render duplicates queue
    function renderDuplicatesTable() {
        const freshDb = getDatabase();
        const tbody = document.getElementById('duplicates-table-body');
        if (!tbody) return;
        tbody.innerHTML = '';

        const pendingDups = freshDb.duplicatePayments.filter(d => d.status === 'Pending');

        if (dupsBadge) {
            if (pendingDups.length > 0) {
                dupsBadge.textContent = pendingDups.length;
                dupsBadge.classList.remove('hidden');
            } else {
                dupsBadge.classList.add('hidden');
            }
        }

        if (pendingDups.length === 0) {
            tbody.innerHTML = `
            <tr>
                <td colspan="7" class="py-8 text-center text-text-secondary">
                    <p>No unresolved payment anomalies in this cycle.</p>
                </td>
            </tr>
        `;
            return;
        }

        pendingDups.forEach(d => {
            const tr = document.createElement('tr');
            tr.className = 'border-b border-outline-variant/40 hover:bg-surface-container-high/30';
            tr.innerHTML = `
            <td class="py-4 px-4 font-mono">${d.id}</td>
            <td class="py-4 px-4 font-semibold text-white">${d.name}</td>
            <td class="py-4 px-4 font-mono text-xs text-primary">${d.ref1} <br> ${d.ref2}</td>
            <td class="py-4 px-4 font-bold text-white">${d.amount}</td>
            <td class="py-4 px-4 text-xs text-error font-semibold">Dual Success Webhook</td>
            <td class="py-4 px-4 text-right">
                <button class="bg-primary-container text-white text-xs font-bold px-3 py-1.5 rounded hover:brightness-110 refund-btn" data-id="${d.id}">
                    Trigger Refund
                </button>
            </td>
        `;
            tbody.appendChild(tr);
        });

        // Handlers
        document.querySelectorAll('.refund-btn').forEach(btn => {
            btn.onclick = function () {
                const id = btn.getAttribute('data-id');
                const localDb = getDatabase();
                localDb.duplicatePayments.forEach(d => {
                    if (d.id === id) {
                        d.status = 'Refunded';
                    }
                });
                saveDatabase(localDb);
                addAuditLog(`Head of ICT initiated automatic Paystack refund for duplicate record ${id}`, 'Head of ICT');
                alert(`Refund request transmitted to Paystack for duplicate transaction ID ${id}. Status changed to REFUNDED.`);
                renderDuplicatesTable();
            };
        });
    }

    // Render webhooks logs
    function renderWebhooksTable() {
        const freshDb = getDatabase();
        const tbody = document.getElementById('webhooks-table-body');
        if (!tbody) return;
        tbody.innerHTML = '';

        freshDb.webhookStream.forEach(w => {
            const tr = document.createElement('tr');
            tr.className = 'border-b border-outline-variant/40 hover:bg-surface-container-high/30';
            let statusColor = 'bg-tertiary/20 text-tertiary border border-tertiary/30';
            if (w.status === 'INVALID_SIGNATURE') statusColor = 'bg-error/20 text-error border border-error/30';
            else if (w.status.includes('Duplicate')) statusColor = 'bg-primary/20 text-primary border border-primary/30';

            tr.innerHTML = `
            <td class="py-4 px-4 font-mono text-xs text-text-secondary">${w.time}</td>
            <td class="py-4 px-4 text-xs font-semibold font-mono text-white">${w.event}</td>
            <td class="py-4 px-4">
                <span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusColor}">${w.status}</span>
            </td>
            <td class="py-4 px-4 font-mono text-[10px] text-text-secondary max-w-[150px] truncate" title='${w.payload}'>${w.payload}</td>
            <td class="py-4 px-4 font-mono text-xs">${w.ip}</td>
            <td class="py-4 px-4 text-xs text-white font-semibold">${w.ledger}</td>
        `;
            tbody.appendChild(tr);
        });
    }

    if (runSyncBtn) {
        runSyncBtn.onclick = function () {
            runSyncBtn.disabled = true;
            runSyncBtn.innerHTML = '<span class="material-symbols-outlined animate-spin text-[18px]">progress_activity</span> Synchronizing Ledger...';

            setTimeout(() => {
                const freshDb = getDatabase();
                freshDb.reconciliationAlerts = 0;
                // Add sync success audit log
                addAuditLog('Triggered manual ledger-to-bank sync sweep', 'Head of ICT');
                saveDatabase(freshDb);

                if (alertCount) alertCount.textContent = 0;
                alert('Sync completed. Detected 1 duplicate/orphan Paystack transaction matching candidate registry.');

                runSyncBtn.disabled = false;
                runSyncBtn.innerHTML = '<span class="material-symbols-outlined text-[18px]">refresh</span> Run Automated Sync';
                renderReconciliationTable();
            }, 1500);
        };
    }

    renderReconciliationTable();
    renderDuplicatesTable();
    renderWebhooksTable();
}

// 6k. ICT OFFICER PORTAL
function setupIctOfficerDashboard() {
    const db = getDatabase();
    // Initialize support tickets if not present
    if (!db.supportTickets) {
        db.supportTickets = [
            { id: 'TKT-901', candidateId: 'RC-2026-8812', name: 'Frank Nwosu', category: 'Payment Delay', desc: 'Paystack payment successful but application wizard still prompts to make payment.', date: '2026-06-30 14:22', status: 'Pending' },
            { id: 'TKT-902', candidateId: 'RC-2026-5541', name: 'Habiba Bello', category: 'Upload Failure', desc: 'Cloudinary fails with HTTP status 413 when uploading O-Level credentials PDF.', date: '2026-06-30 15:45', status: 'Pending' }
        ];
        saveDatabase(db);
    }

    const ticketBadge = document.getElementById('support-tickets-badge');

    function renderTickets() {
        const freshDb = getDatabase();
        const tbody = document.getElementById('support-tickets-table');
        if (!tbody) return;
        tbody.innerHTML = '';

        const pendingCount = freshDb.supportTickets.filter(t => t.status === 'Pending').length;
        if (ticketBadge) {
            if (pendingCount > 0) {
                ticketBadge.textContent = pendingCount;
                ticketBadge.classList.remove('hidden');
            } else {
                ticketBadge.classList.add('hidden');
            }
        }

        if (freshDb.supportTickets.length === 0) {
            tbody.innerHTML = `
            <tr>
                <td colspan="7" class="py-8 text-center text-text-secondary">
                    <p>No support tickets logged.</p>
                </td>
            </tr>
        `;
            return;
        }

        freshDb.supportTickets.forEach(t => {
            const tr = document.createElement('tr');
            tr.className = 'border-b border-outline-variant/40 hover:bg-surface-container-high/30';
            tr.innerHTML = `
            <td class="py-4 px-4 font-mono font-bold text-primary">${t.id}</td>
            <td class="py-4 px-4 font-mono text-xs">${t.candidateId}</td>
            <td class="py-4 px-4"><span class="bg-secondary/15 text-secondary border border-secondary/35 px-2 py-0.5 rounded text-xs font-semibold">${t.category}</span></td>
            <td class="py-4 px-4 text-xs max-w-xs truncate">${t.desc}</td>
            <td class="py-4 px-4 text-xs text-text-secondary">${t.date}</td>
            <td class="py-4 px-4">
                <span class="px-2 py-0.5 rounded text-xs font-semibold ${t.status === 'Pending' ? 'bg-primary/20 text-primary border border-primary/30' : 'bg-tertiary/20 text-tertiary border border-tertiary/30'}">
                    ${t.status}
                </span>
            </td>
            <td class="py-4 px-4 text-right">
                ${t.status === 'Pending' ? `
                    <button class="bg-tertiary hover:brightness-110 text-background text-xs font-bold px-3 py-1.5 rounded resolve-ticket-btn" data-id="${t.id}">
                        Mark Resolved
                    </button>
                ` : `
                    <span class="text-tertiary text-xs font-bold">Resolved</span>
                `}
            </td>
        `;
            tbody.appendChild(tr);
        });

        // Handlers
        document.querySelectorAll('.resolve-ticket-btn').forEach(btn => {
            btn.onclick = function () {
                const id = btn.getAttribute('data-id');
                const localDb = getDatabase();
                localDb.supportTickets.forEach(t => {
                    if (t.id === id) {
                        t.status = 'Resolved';
                        // Mock resolving candidate status if payment delay
                        if (t.category === 'Payment Delay') {
                            localDb.otherApplicants.forEach(app => {
                                if (app.id === t.candidateId) {
                                    app.verified = true;
                                }
                            });
                        }
                    }
                });
                saveDatabase(localDb);
                addAuditLog(`ICT Officer resolved support ticket ${id} manually`, 'ICT Officer');
                alert(`Ticket ${id} marked as resolved. System status updated for candidate.`);
                renderTickets();
            };
        });
    }

    renderTickets();
}

// 6l. PAYMENT RECEIPT SCREEN SETUP
function setupPaymentReceipt() {
    const db = getDatabase();
    const urlParams = new URLSearchParams(window.location.search);
    const type = urlParams.get('type') || 'application';

    const candName = document.getElementById('candidate-name');
    const candId = document.getElementById('candidate-id');
    const candEmail = document.getElementById('candidate-email');
    const receiptNum = document.getElementById('receipt-number');
    const paymentDate = document.getElementById('payment-date');
    const paymentCat = document.getElementById('payment-category');
    const itemTitle = document.getElementById('item-title');
    const itemDesc = document.getElementById('item-desc');
    const itemAmount = document.getElementById('item-amount');
    const itemCharge = document.getElementById('item-charge');
    const totalAmount = document.getElementById('total-amount');

    if (candName) candName.textContent = db.applicant.name;
    if (candId) candId.textContent = db.applicant.id;
    if (candEmail) candEmail.textContent = db.applicant.email;

    const formattedDate = new Date().toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    if (paymentDate) paymentDate.textContent = formattedDate;

    if (type === 'acceptance') {
        if (receiptNum) receiptNum.textContent = db.applicant.acceptanceDetails?.reference || 'PSTK-ACC-88120';
        if (paymentCat) paymentCat.textContent = 'Admissions Acceptance Fee';
        if (itemTitle) itemTitle.textContent = 'Remington College Admissions Acceptance Fee';
        if (itemDesc) itemDesc.textContent = 'Mandatory enrollment deposit for program slot confirmation';
        if (itemAmount) itemAmount.textContent = '₦ 50,000.00';
        if (itemCharge) itemCharge.textContent = '₦ 1,000.00';
        if (totalAmount) totalAmount.textContent = '₦ 51,000.00';
    } else {
        if (receiptNum) receiptNum.textContent = db.applicant.paymentDetails?.reference || 'PSTK-APP-99120';
        if (paymentCat) paymentCat.textContent = 'Application Processing Fee';
        if (itemTitle) itemTitle.textContent = 'Remington College Application Fee';
        if (itemDesc) itemDesc.textContent = '2026/2027 Academic Session Application Form Fee';
        if (itemAmount) itemAmount.textContent = '₦ 6,000.00';
        if (itemCharge) itemCharge.textContent = '₦ 150.00';
        if (totalAmount) totalAmount.textContent = '₦ 6,150.00';
    }
}


    // --- 7. DOCUMENT PDF GENERATOR POPUPS (SIMULATORS) ---

    function generateExamSlipPDF() {
        const db = getDatabase();
        const printWindow = window.open('', '_blank', 'width=800,height=600');

        const slipHTML = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Entrance Exam Slip - Remington College</title>
            <style>
                body { font-family: 'Inter', sans-serif; color: #1e293b; padding: 40px; }
                .border-box { border: 2px solid #722F37; padding: 24px; border-radius: 8px; }
                .header { text-align: center; border-bottom: 2px solid #722F37; padding-bottom: 12px; margin-bottom: 20px; }
                .title { font-size: 24px; font-weight: bold; color: #722F37; }
                .field { margin-bottom: 12px; font-size: 14px; }
                .label { font-weight: bold; color: #64748b; text-transform: uppercase; font-size: 11px; }
                .value { font-size: 16px; font-weight: 600; margin-top: 2px; }
                .stamp { border: 3px dashed #722F37; width: 120px; height: 120px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: bold; transform: rotate(-10deg); color: #722F37; margin-left: auto; }
            </style>
        </head>
        <body>
            <div class="border-box">
                <div class="header">
                    <div class="title">REMINGTON COLLEGE</div>
                    <div>Health Sciences Admissions Entrance Examination Slip</div>
                </div>
                <div style="display: flex; gap: 40px;">
                    <div style="flex: 1;">
                        <div class="field">
                            <div class="label">Candidate Name</div>
                            <div class="value">${db.applicant.name}</div>
                        </div>
                        <div class="field">
                            <div class="label">Candidate ID</div>
                            <div class="value" style="font-family: monospace;">${db.applicant.id}</div>
                        </div>
                        <div class="field">
                            <div class="label">Registered Programme</div>
                            <div class="value">${db.applicant.program}</div>
                        </div>
                    </div>
                    <div style="flex: 1;">
                        <div class="field">
                            <div class="label">Exam Date & Time</div>
                            <div class="value">July 15, 2026 at 9:00 AM Prompt</div>
                        </div>
                        <div class="field">
                            <div class="label">Examination Venue</div>
                            <div class="value">ICT Lab C, North Wing, Main Campus</div>
                        </div>
                        <div class="field">
                            <div class="label">Security Reference</div>
                            <div class="value" style="font-family: monospace; font-size:12px;">SEC-HASH-${db.applicant.paymentDetails?.reference || 'MOCK'}</div>
                        </div>
                    </div>
                </div>
                <div style="margin-top: 30px; display: flex; align-items: center;">
                    <div style="font-size: 11px; color: #64748b; max-width: 400px;">
                        * Bring this printed exam slip and a valid government ID.
                        * Electronic devices are strictly prohibited inside the exam hall.
                    </div>
                    <div class="stamp">OFFICIAL<br>VERIFIED SLIP</div>
                </div>
            </div>
            <script>window.print();</script>
        </body>
        </html>
    `;

        printWindow.document.write(slipHTML);
        printWindow.document.close();
    }

    function generateAdmissionLetterPDF() {
        const db = getDatabase();
        const printWindow = window.open('', '_blank', 'width=800,height=700');

        const letterHTML = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Admission Offer Letter - Remington College</title>
            <style>
                body { font-family: Georgia, serif; color: #0f172a; padding: 50px; line-height: 1.6; }
                .header { text-align: center; border-bottom: 3px double #722F37; padding-bottom: 20px; margin-bottom: 30px; }
                .title { font-size: 28px; font-weight: bold; color: #722F37; font-family: 'Times New Roman', serif; }
                .date { text-align: right; margin-bottom: 20px; font-size: 14px; }
                .salutation { margin-bottom: 20px; font-weight: bold; }
                .body-text { margin-bottom: 20px; text-align: justify; }
                .closing { margin-top: 40px; }
                .stamp { border: 4px double #04502a; width: 140px; height: 140px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: bold; transform: rotate(-15deg); color: #04502a; opacity: 0.7; margin-left: 50px; }
            </style>
        </head>
        <body>
            <div class="header">
                <div class="title">REMINGTON COLLEGE</div>
                <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; color: #64748b; margin-top: 4px;">School of Health Sciences and Technology</div>
                <div style="font-size: 11px; color: #94a3b8; font-style: italic; margin-top: 2px;">Office of the Registrar • admissions@remington.edu.ng</div>
            </div>
            
            <div class="date">${new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</div>
            
            <div style="margin-bottom: 30px;">
                <strong>To:</strong><br>
                ${db.applicant.name}<br>
                Application Reference: ${db.applicant.id}<br>
                Registered Email: ${db.applicant.email}
            </div>
            
            <div class="salutation">Dear ${db.applicant.name.split(' ')[0]},</div>
            
            <div class="body-text">
                I am pleased to inform you that the Admissions Board of Remington College has approved your application for admission into our prestigious <strong>${db.applicant.program}</strong> program for the 2026/2027 academic session.
            </div>
            
            <div class="body-text">
                Your selection was based on your outstanding high school academic credentials and your excellent performance in the College Entrance Examination, where you scored a remarkable <strong>${db.applicant.examScore}%</strong>.
            </div>
            
            <div class="body-text">
                To secure your placement, you are required to complete acceptance fee payments and submit your medical clearances via the portal within fourteen (14) business days of receiving this correspondence. Detailed instruction schedules will follow via email.
            </div>
            
            <div class="body-text">
                We congratulate you on your admission and look forward to welcoming you to the Remington College medical community.
            </div>
            
            <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-top: 60px;">
                <div class="closing">
                    Yours Sincerely,<br><br><br>
                    <strong style="text-decoration: underline;">Dr. Sarah Vance</strong><br>
                    Admissions Registrar, Remington College
                </div>
                <div class="stamp">OFFICIAL<br>ADMISSIONS<br>BOARD APPROVED</div>
            </div>
            <script>window.print();</script>
        </body>
        </html>
    `;

        printWindow.document.write(letterHTML);
        printWindow.document.close();
    }

    // --- 8. GLOBAL EXECUTIONS ON DOM LOAD ---
    document.addEventListener('DOMContentLoaded', () => {
        // Inject floating panel
        injectDemoPanel();

        // Setup page-specific operational logic
        runPageSpecificInteractions();

        // Setup global navigation intercepts
        setupGlobalNavigation();
    });

    function setupGlobalNavigation() {
        const db = getDatabase();
        const currentPath = window.location.pathname;
        const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1);
        const role = db.currentUser ? db.currentUser.role : null;

        let canonicalRole = role;
        if (role === 'applicant' || role === 'Applicant') canonicalRole = 'applicant';
        else if (role === 'admission-officer' || role === 'Admissions Officer') canonicalRole = 'admission-officer';
        else if (role === 'ict-officer' || role === 'ICT Officer') canonicalRole = 'ict-officer';
        else if (role === 'chairman' || role === 'School Board Chairman') canonicalRole = 'chairman';
        else if (role === 'administrator' || role === 'System Admin') canonicalRole = 'administrator';
        else if (role === 'head-admissions' || role === 'Head of Admissions') canonicalRole = 'head-admissions';
        else if (role === 'head-ict' || role === 'Head of ICT') canonicalRole = 'head-ict';

        // Fallback default role based on current page if not logged in (to make preview convenient)
        if (!canonicalRole) {
            if (pageName.includes('applicant_dashboard') || pageName.includes('application_wizard') || pageName.includes('payment_checkout') || pageName.includes('payment_receipt')) {
                canonicalRole = 'applicant';
            } else if (pageName.includes('admin_review')) {
                canonicalRole = 'admission-officer';
            } else if (pageName.includes('score_entry_approval')) {
                canonicalRole = 'ict-officer';
            } else if (pageName.includes('board_dashboard') || pageName.includes('board_panel')) {
                canonicalRole = 'chairman';
            } else if (pageName.includes('system_admin_panel')) {
                canonicalRole = 'administrator';
            } else if (pageName.includes('head_admissions_dashboard')) {
                canonicalRole = 'head-admissions';
            } else if (pageName.includes('head_ict_dashboard')) {
                canonicalRole = 'head-ict';
            } else if (pageName.includes('ict_officer_dashboard')) {
                canonicalRole = 'ict-officer';
            }
        }

        function getDashboardUrl(r) {
            if (r === 'applicant') return PAGES.applicant_dashboard;
            if (r === 'admission-officer') return PAGES.admin_review;
            if (r === 'ict-officer') return PAGES.ict_officer;
            if (r === 'chairman') return PAGES.board_dashboard;
            if (r === 'administrator') return PAGES.system_admin;
            if (r === 'head-admissions') return PAGES.head_admissions;
            if (r === 'head-ict') return PAGES.head_ict;
            return PAGES.landing;
        }

        const navElements = document.querySelectorAll('a, button');
        navElements.forEach(el => {
            const text = (el.textContent || '').trim();
            const lowerText = text.toLowerCase();
            const icon = el.querySelector('.material-symbols-outlined')?.textContent || '';
            const lowerIcon = icon.toLowerCase();

            // 1. Logo / Landing Page link redirect to role dashboard
            if (lowerText.includes('remington') || lowerText.includes('mc admin') || (el.querySelector('span')?.textContent === 'account_balance') || (el.querySelector('span')?.textContent === 'medical_services')) {
                if (el.tagName === 'A' || el.classList.contains('cursor-pointer')) {
                    el.onclick = (e) => {
                        e.preventDefault();
                        window.location.href = getDashboardUrl(canonicalRole);
                    };
                    el.style.cursor = 'pointer';
                    return;
                }
            }

            // 2. Logout / Sign out
            if (lowerText.includes('logout') || lowerText.includes('log out') || lowerText.includes('sign out') || lowerIcon === 'logout') {
                el.onclick = (e) => {
                    e.preventDefault();
                    const freshDb = getDatabase();
                    freshDb.currentUser = null;
                    saveDatabase(freshDb);
                    alert('Session terminated. Redirecting to login...');
                    window.location.href = PAGES.login;
                };
                el.style.cursor = 'pointer';
                return;
            }

            // 3. Dashboard / Workspace
            if (lowerText.includes('dashboard') || lowerText.includes('workspace') || lowerIcon === 'dashboard') {
                el.onclick = (e) => {
                    e.preventDefault();
                    window.location.href = getDashboardUrl(canonicalRole);
                };
                el.style.cursor = 'pointer';
                return;
            }

            // 4. Applications / Reviews
            if (lowerText.includes('applications') || lowerIcon === 'description' || lowerIcon === 'fact_check' || lowerIcon === 'rate_review') {
                el.onclick = (e) => {
                    e.preventDefault();
                    if (canonicalRole === 'applicant') {
                        window.location.href = PAGES.biodata_wizard;
                    } else {
                        window.location.href = PAGES.admin_review;
                    }
                };
                el.style.cursor = 'pointer';
                return;
            }

            // 5. Score Entry / Results
            if (lowerText.includes('score entry') || lowerText.includes('data entry') || lowerText.includes('results') || lowerIcon === 'edit_note' || lowerIcon === 'grade' || lowerIcon === 'database' || lowerIcon === 'history_edu') {
                el.onclick = (e) => {
                    e.preventDefault();
                    if (canonicalRole === 'applicant') {
                        if (db.applicant.examScore !== null) {
                            alert(`Entrance Exam Score: ${db.applicant.examScore}%\nStatus: ${db.applicant.examStatus}`);
                        } else {
                            alert('Entrance examination results are not yet released. Please complete your registration and check back later.');
                        }
                    } else {
                        window.location.href = PAGES.score_entry;
                    }
                };
                el.style.cursor = 'pointer';
                return;
            }

            // 6. Admissions Board / Board panel / Decisions
            if (lowerText.includes('admissions board') || lowerText.includes('board panel') || lowerText.includes('board decisions') || lowerIcon === 'groups' || lowerIcon === 'gavel') {
                el.onclick = (e) => {
                    e.preventDefault();
                    if (canonicalRole === 'chairman') {
                        window.location.href = PAGES.board_panel;
                    } else if (canonicalRole === 'head-admissions' || canonicalRole === 'admission-officer' || canonicalRole === 'administrator') {
                        window.location.href = PAGES.board_dashboard;
                    } else {
                        alert('Admissions Board data is restricted to Board members, Head of Admissions, and Administrators.');
                    }
                };
                el.style.cursor = 'pointer';
                return;
            }

            // 7. Settings / Config
            if (lowerText.includes('settings') || lowerText.includes('config') || lowerIcon === 'settings') {
                el.onclick = (e) => {
                    e.preventDefault();
                    if (canonicalRole === 'applicant') {
                        alert(`Applicant Profile Settings:\n\nName: ${db.applicant.name}\nEmail: ${db.applicant.email}\nProgram: ${db.applicant.program}\nPayment Status: ${db.applicant.paymentCompleted ? 'Paid' : 'Unpaid'}`);
                    } else {
                        window.location.href = PAGES.system_admin;
                    }
                };
                el.style.cursor = 'pointer';
                return;
            }

            // 8. Support / Help
            if (lowerText.includes('support') || lowerText.includes('help') || lowerIcon === 'help' || lowerIcon === 'help_outline') {
                el.onclick = (e) => {
                    e.preventDefault();
                    if (canonicalRole === 'ict-officer') {
                        window.location.href = PAGES.ict_officer;
                    } else {
                        alert('System Support contact: support@remington.edu.ng. Please submit a support ticket in your portal settings.');
                    }
                };
                el.style.cursor = 'pointer';
                return;
            }

            // 9. New Application button click
            if (lowerText.includes('new application') || lowerIcon === 'add_circle') {
                el.onclick = (e) => {
                    e.preventDefault();
                    if (canonicalRole === 'applicant') {
                        window.location.href = PAGES.biodata_wizard;
                    } else {
                        alert('Accessing Admissions Wizard. Setting mock context to Applicant role.');
                        const freshDb = getDatabase();
                        freshDb.currentUser = { role: ROLES.APPLICANT, name: 'John Doe', id: 'RC-9921' };
                        saveDatabase(freshDb);
                        window.location.href = PAGES.biodata_wizard;
                    }
                };
                el.style.cursor = 'pointer';
                return;
            }
        });
    }
