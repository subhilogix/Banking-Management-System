// let customerId, accountId, accountData;

// document.addEventListener('DOMContentLoaded', () => {
//     const token = localStorage.getItem('token');
//     const role = localStorage.getItem('role');
    
//     if (!token || role !== 'customer') {
//         window.location.href = '/';
//         return;
//     }

//     customerId = localStorage.getItem('userId');
    
//     document.getElementById('customerName').textContent = localStorage.getItem('userName');

//     loadAccountData();
//     loadRecentTransactions();
//     setupNavigation();

//     document.getElementById('transferForm').addEventListener('submit', handleTransfer);
//     document.getElementById('requestCardBtn').addEventListener('click', () => openModal('cardRequestModal'));
//     document.getElementById('cardRequestForm').addEventListener('submit', handleCardRequest);
//     document.getElementById('cardType').addEventListener('change', handleCardTypeChange);
    
//     document.getElementById('editProfileBtn').addEventListener('click', openEditProfileModal);
//     document.getElementById('editProfileForm').addEventListener('submit', handleEditProfile);
//     document.getElementById('changePasswordBtn').addEventListener('click', openChangePasswordModal);
//     document.getElementById('changePasswordForm').addEventListener('submit', handleChangePassword);
    
//     document.querySelector('.logout-btn').addEventListener('click', logout);
// });

// function setupNavigation() {
//     const navButtons = document.querySelectorAll('.nav-btn:not(.logout-btn)');
//     navButtons.forEach(btn => {
//         btn.addEventListener('click', () => {
//             const view = btn.dataset.view;
            
//             if (view === 'overview' || view === 'transfer' || view === 'transactions' || view === 'cards') {
//                 navButtons.forEach(b => b.classList.remove('active'));
//                 btn.classList.add('active');
                
//                 document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
//                 document.getElementById(`${view}View`).classList.add('active');
                
//                 if (view === 'transactions') {
//                     loadAllTransactions();
//                 } else if (view === 'cards') {
//                     loadCards();
//                 }
//             }
//         });
//     });
// }

// async function loadAccountData() {
//     showLoader();
//     try {
//         accountData = await api.get(`/api/customer/${customerId}/account`);
        
//         accountId = accountData.AccountID;
//         localStorage.setItem('accountId', accountId);
        
//         document.getElementById('accountId').textContent = accountData.AccountID;
//         document.getElementById('balance').textContent = formatCurrency(accountData.Balance);
//         document.getElementById('accountType').textContent = accountData.AccountType;
//         document.getElementById('accountStatus').textContent = accountData.Status;
        
//         hideLoader();
//     } catch (error) {
//         hideLoader();
//         showToast('Failed to load account data', 'error');
//         console.error(error);
//     }
// }

// async function loadRecentTransactions() {
//     try {
//         const transactions = await api.get(`/api/customer/${customerId}/transactions`);
//         const recentTxns = transactions.slice(0, 5);
        
//         const container = document.getElementById('recentTransactions');
        
//         if (recentTxns.length === 0) {
//             container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">🔭</div><p>No transactions yet</p></div>';
//             return;
//         }
        
//         let html = '<table class="table"><thead><tr><th>Date</th><th>Type</th><th>Amount</th><th>Remarks</th></tr></thead><tbody>';
        
//         recentTxns.forEach(txn => {
//             const badge = getTransactionBadge(txn.Type);
//             const sign = txn.Amount >= 0 ? '+' : '';
//             html += `
//                 <tr>
//                     <td>${formatDateTime(txn.TransactionDate)}</td>
//                     <td><span class="badge ${badge}">${txn.Type}</span></td>
//                     <td style="color: ${txn.Amount >= 0 ? 'var(--secondary-color)' : 'var(--danger-color)'}; font-weight: 600;">
//                         ${sign}₹${formatCurrency(Math.abs(txn.Amount))}
//                     </td>
//                     <td>${txn.Remarks || '-'}</td>
//                 </tr>
//             `;
//         });
        
//         html += '</tbody></table>';
//         container.innerHTML = html;
//     } catch (error) {
//         showToast('Failed to load transactions', 'error');
//         console.error(error);
//     }
// }

// async function loadAllTransactions() {
//     showLoader();
//     try {
//         const transactions = await api.get(`/api/customer/${customerId}/transactions`);
//         const container = document.getElementById('transactionsList');
        
//         if (transactions.length === 0) {
//             container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">🔭</div><p>No transactions yet</p></div>';
//             hideLoader();
//             return;
//         }
        
//         let html = '<table class="table"><thead><tr><th>Transaction ID</th><th>Date</th><th>Type</th><th>Amount</th><th>Remarks</th></tr></thead><tbody>';
        
//         transactions.forEach(txn => {
//             const badge = getTransactionBadge(txn.Type);
//             const sign = txn.Amount >= 0 ? '+' : '';
//             html += `
//                 <tr>
//                     <td>#${txn.TransactionID}</td>
//                     <td>${formatDateTime(txn.TransactionDate)}</td>
//                     <td><span class="badge ${badge}">${txn.Type}</span></td>
//                     <td style="color: ${txn.Amount >= 0 ? 'var(--secondary-color)' : 'var(--danger-color)'}; font-weight: 600;">
//                         ${sign}₹${formatCurrency(Math.abs(txn.Amount))}
//                     </td>
//                     <td>${txn.Remarks || '-'}</td>
//                 </tr>
//             `;
//         });
        
//         html += '</tbody></table>';
//         container.innerHTML = html;
//         hideLoader();
//     } catch (error) {
//         hideLoader();
//         showToast('Failed to load transactions', 'error');
//         console.error(error);
//     }
// }

// async function handleTransfer(e) {
//     e.preventDefault();
    
//     const toAccount = document.getElementById('toAccount').value;
//     const amount = parseFloat(document.getElementById('amount').value);
    
//     if (toAccount == accountId) {
//         showToast('Cannot transfer to the same account', 'error');
//         return;
//     }
    
//     if (amount > accountData.Balance) {
//         showToast('Insufficient balance', 'error');
//         return;
//     }
    
//     showLoader();
//     try {
//         await api.post('/api/customer/transfer', {
//             from_account: accountId,
//             to_account: parseInt(toAccount),
//             amount: amount
//         });
        
//         hideLoader();
//         showToast('Transfer successful!', 'success');
        
//         document.getElementById('transferForm').reset();
//         loadAccountData();
//         loadRecentTransactions();
//     } catch (error) {
//         hideLoader();
//         showToast(error.message || 'Transfer failed', 'error');
//         console.error(error);
//     }
// }

// async function loadCards() {
//     showLoader();
//     try {
//         const cards = await api.get(`/api/customer/${customerId}/cards`);
//         const container = document.getElementById('cardsList');
        
//         if (cards.length === 0) {
//             container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">💳</div><p>No cards available. Request a new card to get started.</p></div>';
//             hideLoader();
//             return;
//         }
        
//         let html = '';
//         cards.forEach(card => {
//             const statusBadge = getStatusBadge(card.Status);
//             html += `
//                 <div class="card-item">
//                     <div class="card-header">
//                         <div class="card-type">${card.CardType} Card</div>
//                         <div class="card-status ${statusBadge}">${card.Status}</div>
//                     </div>
//                     <div class="card-number">${card.CardNumber.replace(/(.{4})/g, '$1 ').trim()}</div>
//                     <div class="card-details">
//                         <div class="card-detail-item">
//                             <p>Valid Thru</p>
//                             <span>${formatDate(card.ExpiryDate)}</span>
//                         </div>
//                         <div class="card-detail-item">
//                             <p>CVV</p>
//                             <span>${card.CVV}</span>
//                         </div>
//                         <div class="card-detail-item">
//                             <p>Status</p>
//                             <span>${card.Status}</span>
//                         </div>
//                         ${card.CardType === 'Credit' ? `
//                         <div class="card-detail-item">
//                             <p>Limit</p>
//                             <span>₹${formatCurrency(card.CardLimit)}</span>
//                         </div>
//                         ` : ''}
//                         ${card.CardType === 'Debit' ? `
//                         <div class="card-detail-item">
//                             <p>Daily Limit</p>
//                             <span>₹${formatCurrency(card.DailyLimit)}</span>
//                         </div>
//                         ` : ''}
//                     </div>
//                     ${card.CardType === 'Credit' && card.Status === 'Active' ? `
//                     <div class="card-actions">
//                         <button class="btn btn-small btn-secondary" onclick="viewBill(${card.CardID})">View Bills</button>
//                     </div>
//                     ` : ''}
//                 </div>
//             `;
//         });
        
//         container.innerHTML = html;
//         hideLoader();
//     } catch (error) {
//         hideLoader();
//         showToast('Failed to load cards', 'error');
//         console.error(error);
//     }
// }

// function handleCardTypeChange(e) {
//     const cardType = e.target.value;
//     if (cardType === 'Credit') {
//         document.getElementById('cardLimitGroup').style.display = 'block';
//         document.getElementById('dailyLimitGroup').style.display = 'none';
//     } else {
//         document.getElementById('cardLimitGroup').style.display = 'none';
//         document.getElementById('dailyLimitGroup').style.display = 'block';
//     }
// }

// async function handleCardRequest(e) {
//     e.preventDefault();
    
//     const cardType = document.getElementById('cardType').value;
//     const cardLimit = document.getElementById('cardLimit').value;
//     const dailyLimit = document.getElementById('dailyLimit').value;
    
//     showLoader();
//     try {
//         await api.post('/api/customer/request_card', {
//             account_id: accountId,
//             card_type: cardType,
//             card_limit: cardType === 'Credit' ? cardLimit : null,
//             daily_limit: cardType === 'Debit' ? dailyLimit : null
//         });
        
//         hideLoader();
//         closeModal('cardRequestModal');
//         showToast('Card request submitted successfully!', 'success');
        
//         document.getElementById('cardRequestForm').reset();
//         loadCards();
//     } catch (error) {
//         hideLoader();
//         showToast(error.message || 'Failed to request card', 'error');
//         console.error(error);
//     }
// }
// async function viewBill(cardId) {
//     showLoader();
//     try {
//         const bills = await api.get(`/api/card/${cardId}/bill`);
//         const container = document.getElementById('billContent');
        
//         if (bills.length === 0) {
//             container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📄</div><p>No bills available</p></div>';
//         } else {
//             let html = '<table class="table"><thead><tr><th>Bill Period</th><th>Due Date</th><th>Total Amount</th><th>Min. Due</th><th>Status</th><th>Action</th></tr></thead><tbody>';
            
//             bills.forEach(bill => {
//                 const statusBadge = getStatusBadge(bill.PaymentStatus);
//                 const canPay = bill.PaymentStatus !== 'Paid';
                
//                 html += `
//                     <tr>
//                         <td>${formatDate(bill.BillingStart)} - ${formatDate(bill.BillingEnd)}</td>
//                         <td>${formatDate(bill.DueDate)}</td>
//                         <td>₹${formatCurrency(bill.TotalAmount)}</td>
//                         <td>₹${formatCurrency(bill.MinimumDue)}</td>
//                         <td><span class="badge ${statusBadge}">${bill.PaymentStatus}</span></td>
//                         <td>
//                             ${canPay ? `
//                                 <button class="btn btn-small btn-primary" 
//                                         onclick="openPayBillModal(${cardId}, ${bill.BillID}, ${bill.TotalAmount}, ${bill.MinimumDue})">
//                                     Pay Bill
//                                 </button>
//                             ` : '<span style="color: var(--secondary-color);">✓ Paid</span>'}
//                         </td>
//                     </tr>
//                 `;
//             });
            
//             html += '</tbody></table>';
//             container.innerHTML = html;
//         }
        
//         hideLoader();
//         openModal('billModal');
//     } catch (error) {
//         hideLoader();
//         showToast('Failed to load bills', 'error');
//         console.error(error);
//     }
// }

// async function loadCustomerProfile() {
//     showLoader();
//     try {
//         const profile = await api.get(`/api/customer/${customerId}/profile`);
//         document.getElementById('editCustName').value = profile.Name;
//         document.getElementById('editCustEmail').value = profile.Email;
//         document.getElementById('editCustPhone').value = profile.PhoneNumber;
//         document.getElementById('editCustAddress').value = profile.Address;
//         hideLoader();
//         openModal('editProfileModal');
//     } catch (error) {
//         hideLoader();
//         showToast('Failed to load profile', 'error');
//     }
// }

// async function handleEditProfile(e) {
//     e.preventDefault();
    
//     const name = document.getElementById('editCustName').value;
//     const email = document.getElementById('editCustEmail').value;
//     const phone_number = document.getElementById('editCustPhone').value;
//     const address = document.getElementById('editCustAddress').value;
    
//     showLoader();
//     try {
//         await api.put(`/api/customer/${customerId}/update-profile`, {
//             name,
//             email,
//             phone_number,
//             address
//         });
//         hideLoader();
//         closeModal('editProfileModal');
//         showToast('Profile updated successfully!', 'success');
//         localStorage.setItem('userName', name);
//         document.getElementById('customerName').textContent = name;
//     } catch (error) {
//         hideLoader();
//         showToast(error.message || 'Failed to update profile', 'error');
//     }
// }

// function openChangePasswordModal() {
//     openModal('changePasswordModal');
// }

// async function handleChangePassword(e) {
//     e.preventDefault();
    
//     const oldPassword = document.getElementById('oldPassword').value;
//     const newPassword = document.getElementById('newPassword').value;
//     const confirmPassword = document.getElementById('confirmPassword').value;
    
//     if (newPassword !== confirmPassword) {
//         showToast('New passwords do not match', 'error');
//         return;
//     }
    
//     showLoader();
//     try {
//         await api.post(`/api/customer/${customerId}/change-password`, {
//             old_password: oldPassword,
//             new_password: newPassword,
//             confirm_password: confirmPassword
//         });
//         hideLoader();
//         closeModal('changePasswordModal');
//         document.getElementById('changePasswordForm').reset();
//         showToast('Password changed successfully!', 'success');
//     } catch (error) {
//         hideLoader();
//         showToast(error.message || 'Failed to change password', 'error');
//     }
// }
// function openPayBillModal(cardId, billId, totalAmount, minimumDue) {
//     document.getElementById('payCardId').value = cardId;
//     document.getElementById('payBillId').value = billId;
//     document.getElementById('payTotalAmount').value = totalAmount;
//     document.getElementById('payMinAmount').value = minimumDue;
//     document.getElementById('payAmount').value = totalAmount;
//     document.getElementById('payAmount').min = minimumDue;
//     document.getElementById('payAmount').max = totalAmount;
    
//     document.getElementById('billTotalDisplay').textContent = formatCurrency(totalAmount);
//     document.getElementById('billMinDisplay').textContent = formatCurrency(minimumDue);
    
//     closeModal('billModal');
//     openModal('payBillModal');
// }

// async function handlePayBill(e) {
//     e.preventDefault();
    
//     const cardId = document.getElementById('payCardId').value;
//     const billId = document.getElementById('payBillId').value;
//     const amount = parseFloat(document.getElementById('payAmount').value);
    
//     // Verify with current account balance
//     if (amount > accountData.Balance) {
//         showToast('Insufficient account balance', 'error');
//         return;
//     }
    
//     if (confirm(`Confirm payment of ₹${formatCurrency(amount)} from your account?`)) {
//         showLoader();
//         try {
//             await api.post(`/api/card/${cardId}/pay_bill/${billId}`, {
//                 amount: amount
//             });
            
//             hideLoader();
//             closeModal('payBillModal');
//             showToast('Bill payment successful!', 'success');
            
//             // Reload account and card data
//             loadAccountData();
//             loadCards();
//             loadRecentTransactions();
//         } catch (error) {
//             hideLoader();
//             showToast(error.message || 'Payment failed', 'error');
//             console.error(error);
//         }
//     }
// }

// function logout() {
//     localStorage.clear();
//     window.location.href = '/';
// }
// //utility functions
// // Customer logout
// function logout() {
//     localStorage.clear();        // clear any stored data
//     window.location.href = '/';  // redirect to home/login page
// }
// // Attach logout to button
// document.addEventListener('DOMContentLoaded', () => {
//     const logoutBtn = document.querySelector('.logout-btn');
//     if (logoutBtn) {
//         logoutBtn.addEventListener('click', logout);
//     }
// });
let customerId, accountId, accountData;

document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    
    if (!token || role !== 'customer') {
        window.location.href = '/';
        return;
    }

    customerId = localStorage.getItem('userId');
    
    document.getElementById('customerName').textContent = localStorage.getItem('userName');

    loadAccountData();
    loadRecentTransactions();
    setupNavigation();

    document.getElementById('transferForm').addEventListener('submit', handleTransfer);
    document.getElementById('requestCardBtn').addEventListener('click', () => openModal('cardRequestModal'));
    document.getElementById('cardRequestForm').addEventListener('submit', handleCardRequest);
    document.getElementById('cardType').addEventListener('change', handleCardTypeChange);
    
    // FIXED: Changed to call loadCustomerProfile first
    document.getElementById('editProfileBtn').addEventListener('click', loadCustomerProfile);
    document.getElementById('editProfileForm').addEventListener('submit', handleEditProfile);
    document.getElementById('changePasswordBtn').addEventListener('click', openChangePasswordModal);
    document.getElementById('changePasswordForm').addEventListener('submit', handleChangePassword);
    
    // FIXED: Added pay bill form handler
    const payBillForm = document.getElementById('payBillForm');
    if (payBillForm) {
        payBillForm.addEventListener('submit', handlePayBill);
    }
    
    document.querySelector('.logout-btn').addEventListener('click', logout);
});

function setupNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn:not(.logout-btn)');
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const view = btn.dataset.view;
            
            if (view === 'overview' || view === 'transfer' || view === 'transactions' || view === 'cards') {
                navButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
                document.getElementById(`${view}View`).classList.add('active');
                
                if (view === 'transactions') {
                    loadAllTransactions();
                } else if (view === 'cards') {
                    loadCards();
                }
            }
        });
    });
}

async function loadAccountData() {
    showLoader();
    try {
        accountData = await api.get(`/api/customer/${customerId}/account`);
        
        accountId = accountData.AccountID;
        localStorage.setItem('accountId', accountId);
        
        document.getElementById('accountId').textContent = accountData.AccountID;
        document.getElementById('balance').textContent = formatCurrency(accountData.Balance);
        document.getElementById('accountType').textContent = accountData.AccountType;
        document.getElementById('accountStatus').textContent = accountData.Status;
        
        hideLoader();
    } catch (error) {
        hideLoader();
        showToast('Failed to load account data', 'error');
        console.error(error);
    }
}

async function loadRecentTransactions() {
    try {
        const transactions = await api.get(`/api/customer/${customerId}/transactions`);
        const recentTxns = transactions.slice(0, 5);
        
        const container = document.getElementById('recentTransactions');
        
        if (recentTxns.length === 0) {
            container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">🔭</div><p>No transactions yet</p></div>';
            return;
        }
        
        let html = '<table class="table"><thead><tr><th>Date</th><th>Type</th><th>Amount</th><th>Remarks</th></tr></thead><tbody>';
        
        recentTxns.forEach(txn => {
            const badge = getTransactionBadge(txn.Type);
            const sign = txn.Amount >= 0 ? '+' : '';
            html += `
                <tr>
                    <td>${formatDateTime(txn.TransactionDate)}</td>
                    <td><span class="badge ${badge}">${txn.Type}</span></td>
                    <td style="color: ${txn.Amount >= 0 ? 'var(--secondary-color)' : 'var(--danger-color)'}; font-weight: 600;">
                        ${sign}₹${formatCurrency(Math.abs(txn.Amount))}
                    </td>
                    <td>${txn.Remarks || '-'}</td>
                </tr>
            `;
        });
        
        html += '</tbody></table>';
        container.innerHTML = html;
    } catch (error) {
        showToast('Failed to load transactions', 'error');
        console.error(error);
    }
}

async function loadAllTransactions() {
    showLoader();
    try {
        const transactions = await api.get(`/api/customer/${customerId}/transactions`);
        const container = document.getElementById('transactionsList');
        
        if (transactions.length === 0) {
            container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">🔭</div><p>No transactions yet</p></div>';
            hideLoader();
            return;
        }
        
        let html = '<table class="table"><thead><tr><th>Transaction ID</th><th>Date</th><th>Type</th><th>Amount</th><th>Remarks</th></tr></thead><tbody>';
        
        transactions.forEach(txn => {
            const badge = getTransactionBadge(txn.Type);
            const sign = txn.Amount >= 0 ? '+' : '';
            html += `
                <tr>
                    <td>#${txn.TransactionID}</td>
                    <td>${formatDateTime(txn.TransactionDate)}</td>
                    <td><span class="badge ${badge}">${txn.Type}</span></td>
                    <td style="color: ${txn.Amount >= 0 ? 'var(--secondary-color)' : 'var(--danger-color)'}; font-weight: 600;">
                        ${sign}₹${formatCurrency(Math.abs(txn.Amount))}
                    </td>
                    <td>${txn.Remarks || '-'}</td>
                </tr>
            `;
        });
        
        html += '</tbody></table>';
        container.innerHTML = html;
        hideLoader();
    } catch (error) {
        hideLoader();
        showToast('Failed to load transactions', 'error');
        console.error(error);
    }
}

async function handleTransfer(e) {
    e.preventDefault();
    
    const toAccount = document.getElementById('toAccount').value;
    const amount = parseFloat(document.getElementById('amount').value);
    
    if (toAccount == accountId) {
        showToast('Cannot transfer to the same account', 'error');
        return;
    }
    
    if (amount > accountData.Balance) {
        showToast('Insufficient balance', 'error');
        return;
    }
    
    showLoader();
    try {
        await api.post('/api/customer/transfer', {
            from_account: accountId,
            to_account: parseInt(toAccount),
            amount: amount
        });
        
        hideLoader();
        showToast('Transfer successful!', 'success');
        
        document.getElementById('transferForm').reset();
        loadAccountData();
        loadRecentTransactions();
    } catch (error) {
        hideLoader();
        showToast(error.message || 'Transfer failed', 'error');
        console.error(error);
    }
}

async function loadCards() {
    showLoader();
    try {
        const cards = await api.get(`/api/customer/${customerId}/cards`);
        const container = document.getElementById('cardsList');
        
        if (cards.length === 0) {
            container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">💳</div><p>No cards available. Request a new card to get started.</p></div>';
            hideLoader();
            return;
        }
        
        let html = '';
        cards.forEach(card => {
            const statusBadge = getStatusBadge(card.Status);
            html += `
                <div class="card-item">
                    <div class="card-header">
                        <div class="card-type">${card.CardType} Card</div>
                        <div class="card-status ${statusBadge}">${card.Status}</div>
                    </div>
                    <div class="card-number">${card.CardNumber.replace(/(.{4})/g, '$1 ').trim()}</div>
                    <div class="card-details">
                        <div class="card-detail-item">
                            <p>Valid Thru</p>
                            <span>${formatDate(card.ExpiryDate)}</span>
                        </div>
                        <div class="card-detail-item">
                            <p>CVV</p>
                            <span>${card.CVV}</span>
                        </div>
                        <div class="card-detail-item">
                            <p>Status</p>
                            <span>${card.Status}</span>
                        </div>
                        ${card.CardType === 'Credit' ? `
                        <div class="card-detail-item">
                            <p>Limit</p>
                            <span>₹${formatCurrency(card.CardLimit)}</span>
                        </div>
                        ` : ''}
                        ${card.CardType === 'Debit' ? `
                        <div class="card-detail-item">
                            <p>Daily Limit</p>
                            <span>₹${formatCurrency(card.DailyLimit)}</span>
                        </div>
                        ` : ''}
                    </div>
                    ${card.CardType === 'Credit' && card.Status === 'Active' ? `
                    <div class="card-actions">
                        <button class="btn btn-small btn-secondary" onclick="viewBill(${card.CardID})">View Bills</button>
                    </div>
                    ` : ''}
                </div>
            `;
        });
        
        container.innerHTML = html;
        hideLoader();
    } catch (error) {
        hideLoader();
        showToast('Failed to load cards', 'error');
        console.error(error);
    }
}

function handleCardTypeChange(e) {
    const cardType = e.target.value;
    if (cardType === 'Credit') {
        document.getElementById('cardLimitGroup').style.display = 'block';
        document.getElementById('dailyLimitGroup').style.display = 'none';
    } else {
        document.getElementById('cardLimitGroup').style.display = 'none';
        document.getElementById('dailyLimitGroup').style.display = 'block';
    }
}

async function handleCardRequest(e) {
    e.preventDefault();
    
    const cardType = document.getElementById('cardType').value;
    const cardLimit = document.getElementById('cardLimit').value;
    const dailyLimit = document.getElementById('dailyLimit').value;
    
    showLoader();
    try {
        await api.post('/api/customer/request_card', {
            account_id: accountId,
            card_type: cardType,
            card_limit: cardType === 'Credit' ? cardLimit : null,
            daily_limit: cardType === 'Debit' ? dailyLimit : null
        });
        
        hideLoader();
        closeModal('cardRequestModal');
        showToast('Card request submitted successfully!', 'success');
        
        document.getElementById('cardRequestForm').reset();
        loadCards();
    } catch (error) {
        hideLoader();
        showToast(error.message || 'Failed to request card', 'error');
        console.error(error);
    }
}

async function viewBill(cardId) {
    showLoader();
    try {
        const bills = await api.get(`/api/card/${cardId}/bill`);
        const container = document.getElementById('billContent');
        
        if (bills.length === 0) {
            container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📄</div><p>No bills available</p></div>';
        } else {
            let html = '<table class="table"><thead><tr><th>Bill Period</th><th>Due Date</th><th>Total Amount</th><th>Min. Due</th><th>Status</th><th>Action</th></tr></thead><tbody>';
            
            bills.forEach(bill => {
                const statusBadge = getStatusBadge(bill.PaymentStatus);
                const canPay = bill.PaymentStatus !== 'Paid';
                
                html += `
                    <tr>
                        <td>${formatDate(bill.BillingStart)} - ${formatDate(bill.BillingEnd)}</td>
                        <td>${formatDate(bill.DueDate)}</td>
                        <td>₹${formatCurrency(bill.TotalAmount)}</td>
                        <td>₹${formatCurrency(bill.MinimumDue)}</td>
                        <td><span class="badge ${statusBadge}">${bill.PaymentStatus}</span></td>
                        <td>
                            ${canPay ? `
                                <button class="btn btn-small btn-primary" 
                                        onclick="openPayBillModal(${cardId}, ${bill.BillID}, ${bill.TotalAmount}, ${bill.MinimumDue})">
                                    Pay Bill
                                </button>
                            ` : '<span style="color: var(--secondary-color);">✓ Paid</span>'}
                        </td>
                    </tr>
                `;
            });
            
            html += '</tbody></table>';
            container.innerHTML = html;
        }
        
        hideLoader();
        openModal('billModal');
    } catch (error) {
        hideLoader();
        showToast('Failed to load bills', 'error');
        console.error(error);
    }
}

async function loadCustomerProfile() {
    showLoader();
    try {
        const profile = await api.get(`/api/customer/${customerId}/profile`);
        document.getElementById('editCustName').value = profile.Name;
        document.getElementById('editCustEmail').value = profile.Email;
        document.getElementById('editCustPhone').value = profile.PhoneNumber;
        document.getElementById('editCustAddress').value = profile.Address;
        hideLoader();
        openModal('editProfileModal');
    } catch (error) {
        hideLoader();
        showToast('Failed to load profile', 'error');
    }
}

async function handleEditProfile(e) {
    e.preventDefault();
    
    const name = document.getElementById('editCustName').value;
    const email = document.getElementById('editCustEmail').value;
    const phone_number = document.getElementById('editCustPhone').value;
    const address = document.getElementById('editCustAddress').value;
    
    showLoader();
    try {
        await api.put(`/api/customer/${customerId}/update-profile`, {
            name,
            email,
            phone_number,
            address
        });
        hideLoader();
        closeModal('editProfileModal');
        showToast('Profile updated successfully!', 'success');
        localStorage.setItem('userName', name);
        document.getElementById('customerName').textContent = name;
    } catch (error) {
        hideLoader();
        showToast(error.message || 'Failed to update profile', 'error');
    }
}

function openChangePasswordModal() {
    openModal('changePasswordModal');
}

async function handleChangePassword(e) {
    e.preventDefault();
    
    const oldPassword = document.getElementById('oldPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (newPassword !== confirmPassword) {
        showToast('New passwords do not match', 'error');
        return;
    }
    
    showLoader();
    try {
        await api.post(`/api/customer/${customerId}/change-password`, {
            old_password: oldPassword,
            new_password: newPassword,
            confirm_password: confirmPassword
        });
        hideLoader();
        closeModal('changePasswordModal');
        document.getElementById('changePasswordForm').reset();
        showToast('Password changed successfully!', 'success');
    } catch (error) {
        hideLoader();
        showToast(error.message || 'Failed to change password', 'error');
    }
}

function openPayBillModal(cardId, billId, totalAmount, minimumDue) {
    document.getElementById('payCardId').value = cardId;
    document.getElementById('payBillId').value = billId;
    document.getElementById('payTotalAmount').value = totalAmount;
    document.getElementById('payMinAmount').value = minimumDue;
    document.getElementById('payAmount').value = totalAmount;
    document.getElementById('payAmount').min = minimumDue;
    document.getElementById('payAmount').max = totalAmount;
    
    document.getElementById('billTotalDisplay').textContent = formatCurrency(totalAmount);
    document.getElementById('billMinDisplay').textContent = formatCurrency(minimumDue);
    
    closeModal('billModal');
    openModal('payBillModal');
}

async function handlePayBill(e) {
    e.preventDefault();
    
    const cardId = document.getElementById('payCardId').value;
    const billId = document.getElementById('payBillId').value;
    const amount = parseFloat(document.getElementById('payAmount').value);
    
    // Verify with current account balance
    if (amount > accountData.Balance) {
        showToast('Insufficient account balance', 'error');
        return;
    }
    
    if (confirm(`Confirm payment of ₹${formatCurrency(amount)} from your account?`)) {
        showLoader();
        try {
            await api.post(`/api/card/${cardId}/pay_bill/${billId}`, {
                amount: amount
            });
            
            hideLoader();
            closeModal('payBillModal');
            showToast('Bill payment successful!', 'success');
            
            // Reload account and card data
            loadAccountData();
            loadCards();
            loadRecentTransactions();
        } catch (error) {
            hideLoader();
            showToast(error.message || 'Payment failed', 'error');
            console.error(error);
        }
    }
}

// FIXED: Removed duplicate logout functions
function logout() {
    localStorage.clear();
    window.location.href = '/';
}