// js/dashboard.js
// Handles dashboard state, role-based UI rendering, and secure access (Deep Space Theme)

let currentDashboardTab = 'overview';

document.addEventListener('DOMContentLoaded', () => {
    const userRole = localStorage.getItem('lionix_userRole');
    const userName = localStorage.getItem('lionix_userName');
    const employeeType = localStorage.getItem('lionix_employeeType');

    // Security Guard: Redirect if no role exists
    if (!userRole) {
        window.location.href = 'login.html';
        return;
    }

    // Set Dashboard Header Information
    document.getElementById('dash-greeting').innerText = `Welcome, ${userName}`;
    document.getElementById('dash-subtitle').innerText = `${userRole.charAt(0).toUpperCase() + userRole.slice(1)} Portal`;

    // Initialize the live clock
    setInterval(() => {
        const now = new Date();
        const timeEl = document.getElementById('live-time');
        const dateEl = document.getElementById('live-date');
        
        if (timeEl) timeEl.innerText = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        if (dateEl) dateEl.innerText = now.toLocaleDateString(undefined, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
    }, 1000);

    // Transform Navbar Login Button to Logout
    setTimeout(() => {
        const navLinks = document.querySelectorAll('a[href="login.html"]');
        navLinks.forEach(link => {
            link.innerHTML = `<i class="fas fa-sign-out-alt mr-2.5 text-lg"></i> Logout`;
            link.href = "#";
            // Swap to a neon warning red style for the logout button
            link.className = link.className
                .replace('from-neon-blue', 'from-rose-500')
                .replace('to-neon-purple', 'to-rose-700')
                .replace('from-[#4F8AFF]', 'from-rose-500')
                .replace('to-[#8B5CF6]', 'to-rose-700')
                .replace('rgba(139,92,246,0.3)', 'rgba(244,63,94,0.3)')
                .replace('rgba(139,92,246,0.5)', 'rgba(244,63,94,0.5)');
            link.onclick = (e) => {
                e.preventDefault();
                logoutUser();
            };
        });
    }, 500);

    // Render the specific dashboard modules
    renderDashboardContent(userRole, employeeType);
});

window.switchDashboardTab = function(tab) {
    currentDashboardTab = tab;
    const userRole = localStorage.getItem('lionix_userRole');
    const employeeType = localStorage.getItem('lionix_employeeType');
    renderDashboardContent(userRole, employeeType);
};

window.logoutUser = function() {
    localStorage.clear();
    if (typeof window.showCustomAlert === "function") {
        window.showCustomAlert("System Alert", "Session terminated securely. Memory wiped.", "index.html");
    } else {
        alert("Logged out securely.");
        window.location.href = 'index.html';
    }
};

function renderDashboardContent(role, employeeType) {
    const contentBox = document.getElementById('dashboard-content');
    let html = '';

    // =========================================
    // 1. MAIN EMPLOYER DASHBOARD
    // =========================================
    if (role === 'employer') {
        const tabsHtml = `
            <div class="flex flex-wrap border-b border-white/10 mb-6 gap-2">
                <button onclick="switchDashboardTab('overview')" class="px-4 py-3 text-sm focus:outline-none ${currentDashboardTab === 'overview' ? 'border-b-2 border-[#4F8AFF] text-white font-bold' : 'text-slate-400 hover:text-white transition'}">Overview & Apps</button>
                <button onclick="switchDashboardTab('attendance')" class="px-4 py-3 text-sm focus:outline-none ${currentDashboardTab === 'attendance' ? 'border-b-2 border-[#4F8AFF] text-white font-bold' : 'text-slate-400 hover:text-white transition'}">Attendance</button>
                <button onclick="switchDashboardTab('payroll')" class="px-4 py-3 text-sm focus:outline-none ${currentDashboardTab === 'payroll' ? 'border-b-2 border-[#4F8AFF] text-white font-bold' : 'text-slate-400 hover:text-white transition'}">Payroll & Slips</button>
                <button onclick="switchDashboardTab('leaves')" class="px-4 py-3 text-sm focus:outline-none ${currentDashboardTab === 'leaves' ? 'border-b-2 border-[#4F8AFF] text-white font-bold' : 'text-slate-400 hover:text-white transition'}">Leaves & Approvals</button>
            </div>
        `;

        let tabContent = '';
        if (currentDashboardTab === 'overview') {
            tabContent = `
                <h3 class="text-xl font-bold mb-4 text-white">Admin Control Apps</h3>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <div class="bg-[#12141D] p-6 rounded-xl border border-white/5 text-center cursor-pointer hover:border-[#4F8AFF]/50 transition transform hover:-translate-y-1 shadow-lg" onclick="alert('Opening Zoom Meeting Room')">
                        <i class="fas fa-video text-3xl text-[#4F8AFF] mb-3 block drop-shadow-[0_0_8px_rgba(79,138,255,0.8)]"></i><span class="font-bold text-slate-300">Zoom</span>
                    </div>
                    <div class="bg-[#12141D] p-6 rounded-xl border border-white/5 text-center cursor-pointer hover:border-[#8B5CF6]/50 transition transform hover:-translate-y-1 shadow-lg" onclick="alert('Opening MS Teams')">
                        <i class="fas fa-users text-3xl text-[#8B5CF6] mb-3 block drop-shadow-[0_0_8px_rgba(139,92,246,0.8)]"></i><span class="font-bold text-slate-300">Teams</span>
                    </div>
                    <div class="bg-[#12141D] p-6 rounded-xl border border-white/5 text-center cursor-pointer hover:border-[#4F8AFF]/50 transition transform hover:-translate-y-1 shadow-lg" onclick="alert('Opening Google Meet')">
                        <i class="fas fa-video text-3xl text-[#4F8AFF] mb-3 block drop-shadow-[0_0_8px_rgba(79,138,255,0.8)]"></i><span class="font-bold text-slate-300">G-Meet</span>
                    </div>
                    <div class="bg-[#12141D] p-6 rounded-xl border border-white/5 text-center cursor-pointer hover:border-[#8B5CF6]/50 transition transform hover:-translate-y-1 shadow-lg" onclick="alert('Opening Skype')">
                        <i class="fab fa-skype text-3xl text-[#8B5CF6] mb-3 block drop-shadow-[0_0_8px_rgba(139,92,246,0.8)]"></i><span class="font-bold text-slate-300">Skype</span>
                    </div>
                </div>
                <h3 class="text-xl font-bold mb-4 text-white">Recent Access Logs</h3>
                <div class="overflow-x-auto border border-white/10 rounded-xl bg-[#12141D] shadow-inner">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-white/5 text-slate-300 border-b border-white/10 text-sm">
                                <th class="p-4 font-semibold">User ID</th>
                                <th class="p-4 font-semibold">Division</th>
                                <th class="p-4 font-semibold">Status</th>
                                <th class="p-4 font-semibold">Last Login</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr class="border-b border-white/5 hover:bg-white/5 transition">
                                <td class="p-4 font-medium text-white">IT_RahulS</td><td class="p-4 text-slate-400 text-sm">Engineering</td><td class="p-4"><span class="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold border border-emerald-500/30">Active</span></td><td class="p-4 text-slate-400 text-sm">10 mins ago</td>
                            </tr>
                            <tr class="border-b border-white/5 hover:bg-white/5 transition">
                                <td class="p-4 font-medium text-white">MED_PriyaP</td><td class="p-4 text-slate-400 text-sm">Billing Dept</td><td class="p-4"><span class="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold border border-emerald-500/30">Active</span></td><td class="p-4 text-slate-400 text-sm">1 hour ago</td>
                            </tr>
                            <tr class="hover:bg-white/5 transition">
                                <td class="p-4 font-medium text-white">Guest_902</td><td class="p-4 text-slate-400 text-sm">External</td><td class="p-4"><span class="bg-slate-500/20 text-slate-400 px-3 py-1 rounded-full text-xs font-bold border border-slate-500/30">Offline</span></td><td class="p-4 text-slate-400 text-sm">Yesterday</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            `;
        } else if (currentDashboardTab === 'attendance') {
            tabContent = `
                <div class="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                    <h3 class="text-xl font-bold text-white">Live Node Attendance</h3>
                    <div class="flex space-x-2">
                        <input type="date" value="2026-05-18" class="p-2 bg-[#12141D] border border-white/10 rounded-lg text-sm text-white outline-none focus:border-[#4F8AFF]">
                        <button class="bg-[#1F2336] text-white border border-white/10 px-4 py-2 rounded-lg text-sm font-bold hover:bg-white/10 transition shadow-lg"><i class="fas fa-download mr-2 text-[#4F8AFF]"></i>Export</button>
                    </div>
                </div>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <div class="bg-[#12141D] p-4 rounded-xl border border-white/5 shadow-lg"><div class="text-slate-400 text-sm font-medium mb-1">Total Workforce</div><div class="text-3xl font-bold text-white">142</div></div>
                    <div class="bg-emerald-900/10 p-4 rounded-xl border border-emerald-500/20 shadow-lg"><div class="text-emerald-400 text-sm font-medium mb-1">Online</div><div class="text-3xl font-bold text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]">128</div></div>
                    <div class="bg-rose-900/10 p-4 rounded-xl border border-rose-500/20 shadow-lg"><div class="text-rose-400 text-sm font-medium mb-1">Offline</div><div class="text-3xl font-bold text-rose-400 drop-shadow-[0_0_8px_rgba(251,113,133,0.8)]">8</div></div>
                    <div class="bg-amber-900/10 p-4 rounded-xl border border-amber-500/20 shadow-lg"><div class="text-amber-400 text-sm font-medium mb-1">Idle / Away</div><div class="text-3xl font-bold text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.8)]">6</div></div>
                </div>
            `;
        } else if (currentDashboardTab === 'payroll') {
            tabContent = `
                <div class="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                    <h3 class="text-xl font-bold text-white">Payroll Management</h3>
                    <div class="flex space-x-2">
                        <select class="p-2 bg-[#12141D] border border-white/10 rounded-lg text-sm text-white outline-none focus:border-[#4F8AFF]">
                            <option>May 2026</option>
                            <option>April 2026</option>
                        </select>
                        <button class="bg-gradient-to-r from-neon-blue to-neon-purple text-white border border-white/10 px-4 py-2 rounded-lg text-sm font-bold transition shadow-[0_0_15px_rgba(79,138,255,0.4)] hover:shadow-[0_0_25px_rgba(79,138,255,0.6)]" onclick="alert('Processing Payroll...')"><i class="fas fa-check-double mr-2"></i> Process All</button>
                    </div>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <div class="bg-[#12141D] p-4 rounded-xl border border-white/5 shadow-lg"><div class="text-slate-400 text-sm font-medium mb-1">Total Payroll</div><div class="text-3xl font-bold text-white">$245,000</div></div>
                    <div class="bg-emerald-900/10 p-4 rounded-xl border border-emerald-500/20 shadow-lg"><div class="text-emerald-400 text-sm font-medium mb-1">Processed</div><div class="text-3xl font-bold text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]">130/142</div></div>
                    <div class="bg-amber-900/10 p-4 rounded-xl border border-amber-500/20 shadow-lg"><div class="text-amber-400 text-sm font-medium mb-1">Pending Review</div><div class="text-3xl font-bold text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.8)]">12</div></div>
                </div>
                <div class="overflow-x-auto border border-white/10 rounded-xl bg-[#12141D] shadow-inner">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-white/5 text-slate-300 border-b border-white/10 text-sm">
                                <th class="p-4 font-semibold">Employee</th>
                                <th class="p-4 font-semibold">Base Pay</th>
                                <th class="p-4 font-semibold">Bonus/Deductions</th>
                                <th class="p-4 font-semibold">Net Pay</th>
                                <th class="p-4 font-semibold">Status</th>
                                <th class="p-4 font-semibold">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr class="border-b border-white/5 hover:bg-white/5 transition">
                                <td class="p-4 font-medium text-white">Rahul Sharma</td><td class="p-4 text-slate-400 text-sm">$8,500</td><td class="p-4 text-emerald-400 text-sm">+$500</td><td class="p-4 font-bold text-white text-sm">$9,000</td><td class="p-4"><span class="bg-amber-500/20 text-amber-400 px-3 py-1 rounded-full text-xs font-bold border border-amber-500/30">Pending</span></td><td class="p-4"><button class="text-neon-blue hover:text-white transition font-semibold text-sm" onclick="this.innerHTML='Approved'; this.classList.add('text-emerald-400');">Approve</button></td>
                            </tr>
                            <tr class="border-b border-white/5 hover:bg-white/5 transition">
                                <td class="p-4 font-medium text-white">Priya Patel</td><td class="p-4 text-slate-400 text-sm">$6,200</td><td class="p-4 text-slate-500 text-sm">$0</td><td class="p-4 font-bold text-white text-sm">$6,200</td><td class="p-4"><span class="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold border border-emerald-500/30">Paid</span></td><td class="p-4"><button class="text-slate-500 hover:text-white transition font-semibold text-sm">View Slip</button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            `;
        } else if (currentDashboardTab === 'leaves') {
            tabContent = `
                <div class="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                    <h3 class="text-xl font-bold text-white">Leave Approvals</h3>
                    <div class="flex space-x-2">
                        <button class="bg-[#1F2336] text-white border border-white/10 px-4 py-2 rounded-lg text-sm font-bold hover:bg-white/10 transition shadow-lg"><i class="fas fa-filter mr-2"></i>Filter Pending</button>
                    </div>
                </div>
                <div class="overflow-x-auto border border-white/10 rounded-xl bg-[#12141D] shadow-inner mb-8">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-white/5 text-slate-300 border-b border-white/10 text-sm">
                                <th class="p-4 font-semibold">Employee</th>
                                <th class="p-4 font-semibold">Type</th>
                                <th class="p-4 font-semibold">Duration</th>
                                <th class="p-4 font-semibold">Reason</th>
                                <th class="p-4 font-semibold">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr class="border-b border-white/5 hover:bg-white/5 transition">
                                <td class="p-4 font-medium text-white">Amit Kumar</td><td class="p-4 text-rose-400 text-sm">Sick Leave</td><td class="p-4 text-slate-300 text-sm">May 20 - May 22 (3 Days)</td><td class="p-4 text-slate-400 text-sm truncate max-w-[200px]">Medical emergency, attached note.</td><td class="p-4 flex gap-2"><button class="bg-emerald-500/20 text-emerald-400 p-2 rounded-lg hover:bg-emerald-500/40 transition border border-emerald-500/30" title="Approve" onclick="this.parentElement.parentElement.style.opacity='0.3';"><i class="fas fa-check"></i></button><button class="bg-rose-500/20 text-rose-400 p-2 rounded-lg hover:bg-rose-500/40 transition border border-rose-500/30" title="Reject" onclick="this.parentElement.parentElement.style.opacity='0.3';"><i class="fas fa-times"></i></button></td>
                            </tr>
                            <tr class="border-b border-white/5 hover:bg-white/5 transition">
                                <td class="p-4 font-medium text-white">Sarah Jenkins</td><td class="p-4 text-[#4F8AFF] text-sm">Vacation</td><td class="p-4 text-slate-300 text-sm">June 01 - June 10 (10 Days)</td><td class="p-4 text-slate-400 text-sm truncate max-w-[200px]">Annual family vacation.</td><td class="p-4 flex gap-2"><button class="bg-emerald-500/20 text-emerald-400 p-2 rounded-lg hover:bg-emerald-500/40 transition border border-emerald-500/30" title="Approve" onclick="this.parentElement.parentElement.style.opacity='0.3';"><i class="fas fa-check"></i></button><button class="bg-rose-500/20 text-rose-400 p-2 rounded-lg hover:bg-rose-500/40 transition border border-rose-500/30" title="Reject" onclick="this.parentElement.parentElement.style.opacity='0.3';"><i class="fas fa-times"></i></button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            `;
        } else {
            tabContent = `<div class="py-16 text-center animate-fade-in-up"><i class="fas fa-microchip text-6xl text-[#1F2336] mb-4"></i><h3 class="text-xl font-bold text-white">Module Initializing</h3><p class="text-slate-500 mt-2">Connecting to encrypted payroll and leave servers...</p></div>`;
        }

        html = `<div class="bg-[#0A0C14]/90 backdrop-blur-2xl rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] p-6 md:p-8 border border-white/5 animate-fade-in-up" style="animation-delay: 0.2s;">${tabsHtml}<div class="fade-in">${tabContent}</div></div>`;

    } 
    // =========================================
    // 2. MEDICAL BILLING EMPLOYEE DASHBOARD
    // =========================================
    else if (role === 'employee' && employeeType === 'medbilling') {
        html = `
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in-up" style="animation-delay: 0.2s;">
                <div class="lg:col-span-2 space-y-6">
                    <div class="bg-[#0A0C14]/90 backdrop-blur-2xl rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] p-6 md:p-8 border border-white/5">
                        <h3 class="text-xl font-bold mb-6 text-white border-b border-white/10 pb-4">
                            <i class="fas fa-file-medical-alt text-emerald-400 mr-3 drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]"></i>Medical Billing Portal
                        </h3>
                        <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            <div class="bg-[#12141D] hover:bg-white/5 p-6 rounded-2xl border border-white/5 text-center cursor-pointer transition transform hover:-translate-y-1 hover:border-emerald-500/50 group" onclick="alert('Opening Claims')">
                                <i class="fas fa-file-upload text-3xl text-slate-500 group-hover:text-emerald-400 mb-3 block transition drop-shadow-[0_0_5px_rgba(52,211,153,0)] group-hover:drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]"></i>
                                <span class="font-bold text-slate-300 text-sm">Submit Claims</span>
                            </div>
                            <div class="bg-[#12141D] hover:bg-white/5 p-6 rounded-2xl border border-white/5 text-center cursor-pointer transition transform hover:-translate-y-1 hover:border-[#4F8AFF]/50 group" onclick="alert('Payment Posting')">
                                <i class="fas fa-hand-holding-usd text-3xl text-slate-500 group-hover:text-[#4F8AFF] mb-3 block transition drop-shadow-[0_0_5px_rgba(79,138,255,0)] group-hover:drop-shadow-[0_0_8px_rgba(79,138,255,0.8)]"></i>
                                <span class="font-bold text-slate-300 text-sm">Payments</span>
                            </div>
                            <div class="bg-[#12141D] hover:bg-white/5 p-6 rounded-2xl border border-white/5 text-center cursor-pointer transition transform hover:-translate-y-1 hover:border-rose-500/50 group" onclick="alert('Denial Management')">
                                <i class="fas fa-exclamation-circle text-3xl text-slate-500 group-hover:text-rose-400 mb-3 block transition drop-shadow-[0_0_5px_rgba(244,63,94,0)] group-hover:drop-shadow-[0_0_8px_rgba(244,63,94,0.8)]"></i>
                                <span class="font-bold text-slate-300 text-sm">Denials</span>
                            </div>
                            <div class="bg-[#12141D] hover:bg-white/5 p-6 rounded-2xl border border-white/5 text-center cursor-pointer transition transform hover:-translate-y-1 hover:border-[#8B5CF6]/50 group" onclick="alert('Verify Insurance')">
                                <i class="fas fa-shield-alt text-3xl text-slate-500 group-hover:text-[#8B5CF6] mb-3 block transition drop-shadow-[0_0_5px_rgba(139,92,246,0)] group-hover:drop-shadow-[0_0_8px_rgba(139,92,246,0.8)]"></i>
                                <span class="font-bold text-slate-300 text-sm">Ins. Verify</span>
                            </div>
                            <div class="bg-[#12141D] hover:bg-white/5 p-6 rounded-2xl border border-white/5 text-center cursor-pointer transition transform hover:-translate-y-1 hover:border-amber-500/50 group" onclick="alert('Patient Invoice')">
                                <i class="fas fa-file-invoice text-3xl text-slate-500 group-hover:text-amber-400 mb-3 block transition drop-shadow-[0_0_5px_rgba(245,158,11,0)] group-hover:drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]"></i>
                                <span class="font-bold text-slate-300 text-sm">Invoicing</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="lg:col-span-1 space-y-6">
                    <div class="bg-[#0A0C14]/90 backdrop-blur-2xl rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] p-6 border border-white/5 h-full">
                        <h3 class="text-lg font-bold mb-4 border-b border-white/10 pb-4 text-white">Tasks & Follow-ups</h3>
                        <ul class="space-y-4">
                            <li class="flex items-start bg-[#12141D] p-4 rounded-xl border border-white/5 shadow-inner">
                                <div class="bg-rose-500/20 text-rose-400 w-10 h-10 flex items-center justify-center rounded-lg mr-3 shrink-0 border border-rose-500/30">
                                    <i class="fas fa-exclamation-triangle"></i>
                                </div>
                                <div class="flex-grow">
                                    <p class="font-bold text-sm text-white">Review Denied Claims</p>
                                    <p class="text-xs text-slate-400 mt-1">12 Pending - <span class="text-rose-400">High Priority</span></p>
                                </div>
                                <button class="text-slate-500 hover:text-emerald-400 transition" onclick="this.parentElement.style.opacity='0.5'; this.innerHTML='<i class=\\'fas fa-check-circle\\'></i>';"><i class="far fa-circle"></i></button>
                            </li>
                            <li class="flex items-start bg-[#12141D] p-4 rounded-xl border border-white/5 shadow-inner">
                                <div class="bg-[#4F8AFF]/20 text-[#4F8AFF] w-10 h-10 flex items-center justify-center rounded-lg mr-3 shrink-0 border border-[#4F8AFF]/30">
                                    <i class="fas fa-phone"></i>
                                </div>
                                <div class="flex-grow">
                                    <p class="font-bold text-sm text-white">Aetna Follow-up</p>
                                    <p class="text-xs text-slate-400 mt-1">Call regarding Claim #8492</p>
                                </div>
                                <button class="text-slate-500 hover:text-emerald-400 transition" onclick="this.parentElement.style.opacity='0.5'; this.innerHTML='<i class=\\'fas fa-check-circle\\'></i>';"><i class="far fa-circle"></i></button>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        `;
    }
    // =========================================
    // 3. IT / STANDARD EMPLOYEE DASHBOARD
    // =========================================
    else if (role === 'employee') {
        html = `
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in-up" style="animation-delay: 0.2s;">
                <div class="lg:col-span-2 space-y-6">
                    <div class="bg-[#0A0C14]/90 backdrop-blur-2xl rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] p-6 md:p-8 border border-white/5">
                        <h3 class="text-xl font-bold mb-6 text-white border-b border-white/10 pb-4">
                            <i class="fas fa-code-branch text-[#8B5CF6] mr-3 drop-shadow-[0_0_8px_rgba(139,92,246,0.8)]"></i>IT Engineering Workspace
                        </h3>
                        <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            <div class="bg-[#12141D] hover:bg-white/5 p-6 rounded-2xl border border-white/5 text-center cursor-pointer transition transform hover:-translate-y-1 hover:border-[#4F8AFF]/50 group" onclick="alert('Accessing Source Control')">
                                <i class="fab fa-git-alt text-3xl text-slate-500 group-hover:text-[#4F8AFF] mb-3 block transition drop-shadow-[0_0_5px_rgba(79,138,255,0)] group-hover:drop-shadow-[0_0_8px_rgba(79,138,255,0.8)]"></i>
                                <span class="font-bold text-slate-300 text-sm">Source Control</span>
                            </div>
                            <div class="bg-[#12141D] hover:bg-white/5 p-6 rounded-2xl border border-white/5 text-center cursor-pointer transition transform hover:-translate-y-1 hover:border-[#8B5CF6]/50 group" onclick="alert('Accessing Jira')">
                                <i class="fab fa-jira text-3xl text-slate-500 group-hover:text-[#8B5CF6] mb-3 block transition drop-shadow-[0_0_5px_rgba(139,92,246,0)] group-hover:drop-shadow-[0_0_8px_rgba(139,92,246,0.8)]"></i>
                                <span class="font-bold text-slate-300 text-sm">Agile Boards</span>
                            </div>
                            <div class="bg-[#12141D] hover:bg-white/5 p-6 rounded-2xl border border-white/5 text-center cursor-pointer transition transform hover:-translate-y-1 hover:border-[#4F8AFF]/50 group" onclick="alert('Accessing AWS Console')">
                                <i class="fab fa-aws text-3xl text-slate-500 group-hover:text-[#4F8AFF] mb-3 block transition drop-shadow-[0_0_5px_rgba(79,138,255,0)] group-hover:drop-shadow-[0_0_8px_rgba(79,138,255,0.8)]"></i>
                                <span class="font-bold text-slate-300 text-sm">Cloud Console</span>
                            </div>
                            <div class="bg-[#12141D] hover:bg-white/5 p-6 rounded-2xl border border-white/5 text-center cursor-pointer transition transform hover:-translate-y-1 hover:border-[#8B5CF6]/50 group" onclick="alert('Opening Core ERP')">
                                <i class="fas fa-database text-3xl text-slate-500 group-hover:text-[#8B5CF6] mb-3 block transition drop-shadow-[0_0_5px_rgba(139,92,246,0)] group-hover:drop-shadow-[0_0_8px_rgba(139,92,246,0.8)]"></i>
                                <span class="font-bold text-slate-300 text-sm">Core ERP</span>
                            </div>
                            <div class="bg-[#12141D] hover:bg-white/5 p-6 rounded-2xl border border-white/5 text-center cursor-pointer transition transform hover:-translate-y-1 hover:border-[#4F8AFF]/50 group" onclick="alert('Opening IT Support Desk')">
                                <i class="fas fa-headset text-3xl text-slate-500 group-hover:text-[#4F8AFF] mb-3 block transition drop-shadow-[0_0_5px_rgba(79,138,255,0)] group-hover:drop-shadow-[0_0_8px_rgba(79,138,255,0.8)]"></i>
                                <span class="font-bold text-slate-300 text-sm">Raise Ticket</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="lg:col-span-1 space-y-6">
                    <div class="bg-[#0A0C14]/90 backdrop-blur-2xl rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] p-6 border border-white/5 h-full">
                        <h3 class="text-lg font-bold mb-4 border-b border-white/10 pb-4 text-white">System Tasks & Meets</h3>
                        <ul class="space-y-4">
                            <li class="flex items-start bg-[#12141D] p-4 rounded-xl border border-white/5 shadow-inner">
                                <div class="bg-[#4F8AFF]/20 text-[#4F8AFF] w-10 h-10 flex items-center justify-center rounded-lg mr-3 shrink-0 border border-[#4F8AFF]/30">
                                    <i class="fas fa-code"></i>
                                </div>
                                <div class="flex-grow">
                                    <p class="font-bold text-sm text-white">Sprint Planning</p>
                                    <p class="text-xs text-slate-400 mt-1">10:00 AM - Dev Team</p>
                                </div>
                                <button class="text-slate-500 hover:text-emerald-400 transition" onclick="this.parentElement.style.opacity='0.5'; this.innerHTML='<i class=\\'fas fa-check-circle\\'></i>';"><i class="far fa-circle"></i></button>
                            </li>
                            <li class="flex items-start bg-[#12141D] p-4 rounded-xl border border-white/5 shadow-inner">
                                <div class="bg-[#8B5CF6]/20 text-[#8B5CF6] w-10 h-10 flex items-center justify-center rounded-lg mr-3 shrink-0 border border-[#8B5CF6]/30">
                                    <i class="fas fa-server"></i>
                                </div>
                                <div class="flex-grow">
                                    <p class="font-bold text-sm text-white">Database Migration</p>
                                    <p class="text-xs text-slate-400 mt-1">2:00 PM - DevOps Sync</p>
                                </div>
                                <button class="text-slate-500 hover:text-emerald-400 transition" onclick="this.parentElement.style.opacity='0.5'; this.innerHTML='<i class=\\'fas fa-check-circle\\'></i>';"><i class="far fa-circle"></i></button>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        `;
    }
    // =========================================
    // 4. GUEST / CANDIDATE DASHBOARD
    // =========================================
    else if (role === 'guest') {
        html = `
            <div class="bg-[#0A0C14]/90 backdrop-blur-2xl rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] p-6 md:p-8 border border-white/5 animate-fade-in-up" style="animation-delay: 0.2s;">
                <h3 class="text-xl font-bold mb-6 text-white flex items-center">
                    <i class="fas fa-briefcase text-[#8B5CF6] mr-3 text-2xl drop-shadow-[0_0_8px_rgba(139,92,246,0.8)]"></i> My Job Applications
                </h3>
                <div class="overflow-x-auto border border-white/10 rounded-xl bg-[#12141D] shadow-inner">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-white/5 text-slate-300 border-b border-white/10 text-sm">
                                <th class="p-4 font-semibold">Job Title</th>
                                <th class="p-4 font-semibold">Location</th>
                                <th class="p-4 font-semibold">Applied Date</th>
                                <th class="p-4 font-semibold">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr class="border-b border-white/5 hover:bg-white/5 transition"><td class="p-4 font-bold text-white text-sm">Senior Frontend Engineer</td><td class="p-4 text-slate-400 text-sm">Hybrid</td><td class="p-4 text-slate-400 text-sm">May 15, 2026</td><td class="p-4"><span class="bg-white/10 text-slate-300 px-3 py-1 rounded-full text-xs font-bold border border-white/20">Applied</span></td></tr>
                            <tr class="border-b border-white/5 hover:bg-white/5 transition"><td class="p-4 font-bold text-white text-sm">Blockchain Dev</td><td class="p-4 text-slate-400 text-sm">Remote Global</td><td class="p-4 text-slate-400 text-sm">Apr 02, 2026</td><td class="p-4"><span class="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold border border-emerald-500/30">Interviewing</span></td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }

    // Inject the generated HTML into the DOM
    contentBox.innerHTML = html;
}