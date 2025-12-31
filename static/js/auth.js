// let selectedRole = 'customer';

// document.addEventListener('DOMContentLoaded', () => {
//     // Role selector
//     const roleButtons = document.querySelectorAll('.role-btn');
//     roleButtons.forEach(btn => {
//         btn.addEventListener('click', () => {
//             roleButtons.forEach(b => b.classList.remove('active'));
//             btn.classList.add('active');
//             selectedRole = btn.dataset.role;
//         });
//     });

//     // Login form
//     const loginForm = document.getElementById('loginForm');
//     if (loginForm) {
//         loginForm.addEventListener('submit', handleLogin);
//     }
// });

// async function handleLogin(e) {
//     e.preventDefault();

//     const username = document.getElementById('username').value;
//     const password = document.getElementById('password').value;

//     showLoader();

//     try {
//         const response = await api.post('/api/login', {
//             username,
//             password,
//             role: selectedRole
//         });

//         // Store token and user info
//         localStorage.setItem('token', response.token);
//         localStorage.setItem('role', response.role);
//         localStorage.setItem('userId', response.user_id);
//         localStorage.setItem('userName', response.name);

//         if (response.role === 'customer') {
//             localStorage.setItem('accountId', response.account_id);
//             window.location.href = '/customer/dashboard';
//         } else {
//             localStorage.setItem('empRole', response.emp_role);
//             localStorage.setItem('branchId', response.branch_id);
//             window.location.href = '/employee/dashboard';
//         }

//         hideLoader();
//         showToast('Login successful!', 'success');
//     } catch (error) {
//         hideLoader();
//         showToast(error.message || 'Login failed', 'error');
//     }
// }

// function logout() {
//     localStorage.clear();
//     window.location.href = '/';
// }
let selectedRole = 'customer';

document.addEventListener('DOMContentLoaded', () => {
    // Role selector buttons
    const roleButtons = document.querySelectorAll('.role-btn');
    roleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            roleButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedRole = btn.dataset.role;
        });
    });

    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
});

async function handleLogin(e) {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    showLoader();

    try {
        const response = await api.post('/api/login', {
            username,
            password,
            role: selectedRole
        });

        // ✅ Store all common data
        localStorage.setItem('token', response.token);
        localStorage.setItem('role', response.role);
        localStorage.setItem('userId', response.user_id);
        localStorage.setItem('userName', response.name);

        if (response.role === 'customer') {
            // ✅ make sure account_id & account_type are stored safely
            if (response.account_id) {
                localStorage.setItem('accountId', response.account_id);
            }
            if (response.account_type) {
                localStorage.setItem('accountType', response.account_type);
            }
            window.location.href = '/customer/dashboard';
        } else {
            if (response.emp_role) {
                localStorage.setItem('empRole', response.emp_role);
            }
            if (response.branch_id) {
                localStorage.setItem('branchId', response.branch_id);
            }
            window.location.href = '/employee/dashboard';
        }

        hideLoader();
        showToast('Login successful!', 'success');
    } catch (error) {
        hideLoader();
        showToast(error.message || 'Login failed', 'error');
    }
}

function logout() {
    localStorage.clear();
    window.location.href = '/';
}