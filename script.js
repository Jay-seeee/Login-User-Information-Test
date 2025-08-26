
function setupPasswordToggle(passwordInputId, toggleButtonId) {
    const passwordInput = document.getElementById(passwordInputId);
    const toggleButton = document.getElementById(toggleButtonId);

    if (passwordInput && toggleButton) {
        toggleButton.addEventListener('click', function () {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            this.textContent = type === 'password' ? 'Show' : 'Hide';
        });
    }
}
setupPasswordToggle('login-password', 'toggleLoginPassword');
setupPasswordToggle('create-password', 'toggleCreatePassword');
setupPasswordToggle('new-password', 'toggleNewPassword');


document.addEventListener('DOMContentLoaded', () => {
    const loginView = document.getElementById('login-view');
    const createAccountView = document.getElementById('create-account-view');
    const resetPasswordView = document.getElementById('reset-password-view');
    const profileView = document.getElementById('profile-view');
    const editProfileView = document.getElementById('edit-profile-view');

    const linkCreateAccount = document.getElementById('link-create-account');
    const linkBackToLogin = document.getElementById('link-back-to-login');
    const linkResetPassword = document.getElementById('link-reset-password');
    const linkBackToLoginFromReset = document.getElementById('link-back-to-login-from-reset');
    const editProfileButton = document.getElementById('edit-profile-button');
    const linkBackToProfile = document.getElementById('link-back-to-profile');
    const logoutButton = document.getElementById('logout-button');

    const showView = (viewToShow) => {
        [loginView, createAccountView, resetPasswordView, profileView, editProfileView].forEach(view => {
            view.classList.add('hidden');
            view.classList.remove('active'); 
        });
        viewToShow.classList.remove('hidden');
        viewToShow.classList.add('active');
    };

    showView(loginView);

    linkCreateAccount.addEventListener('click', (e) => {
        e.preventDefault();
        showView(createAccountView);
    });

    linkBackToLogin.addEventListener('click', (e) => {
        e.preventDefault();
        showView(loginView);
    });

    linkResetPassword.addEventListener('click', (e) => {
        e.preventDefault();
        showView(resetPasswordView);
    });

    linkBackToLoginFromReset.addEventListener('click', (e) => {
        e.preventDefault();
        showView(loginView);
    });

    editProfileButton.addEventListener('click', (e) => {
        e.preventDefault();
        showView(editProfileView);
    });

    linkBackToProfile.addEventListener('click', (e) => {
        e.preventDefault();
        showView(profileView);
    });

    logoutButton.addEventListener('click', (e) => {
        e.preventDefault();
        showView(loginView); 
        document.getElementById('profile-details').innerHTML = ''; 
    });


    const loginForm = document.getElementById('login-form');
    const loginMessage = document.getElementById('login-message');
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('login-username').value;
        const password = document.getElementById('login-password').value;
        
        if (username === 'user' && password === 'password') {
            loginMessage.textContent = '';
            showView(profileView);
            document.getElementById('profile-details').innerHTML = `
                <p><strong class="text-gray-700">Username:</strong> user</p>
                <p><strong class="text-gray-700">Full Name:</strong> John Doe</p>
                <p><strong class="text-gray-700">Date of Birth:</strong> 01/01/1990</p>
                <p><strong class="text-gray-700">Email:</strong> john.doe@example.com</p>
                <p><strong class="text-gray-700">Address:</strong> 123 Main St, Anytown</p>
                <p><strong class="text-gray-700">School:</strong> University of Example</p>
                <p><strong class="text-gray-700">Year:</strong> Senior</p>
                <p><strong class="text-gray-700">Course:</strong> Computer Science</p>
            `;
        } else {
            loginMessage.textContent = 'Invalid username or password.';
        }
    });

    const createAccountForm = document.getElementById('create-account-form');
    const createAccountMessage = document.getElementById('create-account-message');
    createAccountForm.addEventListener('submit', (e) => {
        e.preventDefault();
        createAccountMessage.textContent = 'Account creation simulated. Back to login.';
        createAccountMessage.classList.remove('text-red-500');
        createAccountMessage.classList.add('text-green-500');
        setTimeout(() => {
            showView(loginView);
            createAccountMessage.textContent = '';
            createAccountMessage.classList.remove('text-green-500');
            createAccountMessage.classList.add('text-red-500');
        }, 2000);
    });

    const resetPasswordForm = document.getElementById('reset-password-form');
    const resetPasswordMessage = document.getElementById('reset-password-message');
    resetPasswordForm.addEventListener('submit', (e) => {
        e.preventDefault();
        resetPasswordMessage.textContent = 'Password reset simulated. Check your email (not really).';
        resetPasswordMessage.classList.remove('text-red-500');
        resetPasswordMessage.classList.add('text-green-500');
        setTimeout(() => {
            showView(loginView);
            resetPasswordMessage.textContent = '';
            resetPasswordMessage.classList.remove('text-green-500');
            resetPasswordMessage.classList.add('text-red-500');
        }, 2000);
    });

    const editProfileForm = document.getElementById('edit-profile-form');
    const editProfileMessage = document.getElementById('edit-profile-message');
    editProfileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        editProfileMessage.textContent = 'Profile updated successfully!';
        editProfileMessage.classList.remove('text-red-500');
        editProfileMessage.classList.add('text-green-500');
        setTimeout(() => {
            showView(profileView);
            editProfileMessage.textContent = '';
            editProfileMessage.classList.remove('text-green-500');
            editProfileMessage.classList.add('text-red-500');
            document.getElementById('profile-details').innerHTML = `
                <p><strong class="text-gray-700">Username:</strong> user</p>
                <p><strong class="text-gray-700">Full Name:</strong> ${document.getElementById('edit-name').value}</p>
                <p><strong class="text-gray-700">Date of Birth:</strong> ${document.getElementById('edit-dob').value}</p>
                <p><strong class="text-gray-700">Email:</strong> ${document.getElementById('edit-email').value}</p>
                <p><strong class="text-gray-700">Address:</strong> ${document.getElementById('edit-address').value}</p>
                <p><strong class="text-gray-700">School:</strong> ${document.getElementById('edit-school').value}</p>
                <p><strong class="text-gray-700">Year:</strong> ${document.getElementById('edit-year').value}</p>
                <p><strong class="text-gray-700">Course:</strong> ${document.getElementById('edit-course').value}</p>
            `;
        }, 2000);
    });


    const messageBox = document.getElementById('message-box');
    const messageContent = document.getElementById('message-content');
    const closeMessageButton = document.getElementById('close-message');

    function showMessage(message) {
        messageContent.textContent = message;
        messageBox.classList.remove('hidden');
    }

    closeMessageButton.addEventListener('click', () => {
        messageBox.classList.add('hidden');
    });

});
