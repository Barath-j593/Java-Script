function validate(event) {
    event.preventDefault();

    const username = document.getElementById('username');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('password2');
    const error1 = document.querySelector('.error1');
    const error2 = document.querySelector('.error2');
    const error3 = document.querySelector('.error3');
    const error4 = document.querySelector('.error4');
    let isValid = true;

    // Username validation
    let unameregex = /^[a-zA-Z0-9_]{3,15}$/;
    if (username.value.trim() === '' || !unameregex.test(username.value)) {
        error1.style.display = 'block';
        isValid = false;
        
    } else {
        error1.style.display = 'none';
    }
    // Email validation
    let emailregex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === '' || !emailregex.test(email.value)) {
        error2.style.display = 'block';
        isValid = false;
    } else {
        error2.style.display = 'none';
    }
    // Password validation
    if (password.value.trim() === '' || password.value.length < 6 || password.value.length > 20) {
        error3.style.display = 'block';
        isValid = false;
        return;
    } else {
        error3.style.display = 'none';
    }
    // Confirm Password validation
    if (confirmPassword.value.trim() === '' || confirmPassword.value !== password.value) {
        error4.style.display = 'block';
        isValid = false;
        
    } else {
        error4.style.display = 'none';
    }
    if (isValid) {
        alert('Form submitted successfully!');
        event.target.submit();
    }

}