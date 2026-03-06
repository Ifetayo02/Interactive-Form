const form = document.getElementById('registrationForm');
const submitBtn = document.getElementById('submitBtn');
const nameInput = document.getElementById('name');
const email = document.getElementById('email');
const pass = document.getElementById('password');

const emailError = document.querySelector('#emailError');
const passError = document.querySelector('#passwordError');

const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function toggleBtn() {
    const isValid = regex.test(email.value) && pass.value.length >= 8 && nameInput.value.trim() !== "";
    
    if (isValid) {
        submitBtn.disabled = false;
        submitBtn.style.opacity = "1";
        submitBtn.style.cursor = 'pointer';
    } else {
        submitBtn.disabled = true;
        submitBtn.style.opacity = "0.5";
        submitBtn.style.cursor = 'not-allowed';
    }
}

function showSuccessState() {
    form.style.display = 'none';
    const successState = document.getElementById('successState');
    successState.classList.remove('hidden');
    console.log('Form Submitted Successfully:', {
        name: nameInput.value,
        email: email.value
    });
}
email.addEventListener('input', () => {
    const emailValue = email.value;

    if (emailValue === "") {
        emailError.textContent = "";
        email.classList.remove('invalid');
        email.style.borderColor = "";
    } else if (emailValue.length > 5) {
        if (!regex.test(emailValue)) {
            emailError.textContent = "Please enter a valid email address";
            email.classList.add('invalid');
            email.style.borderColor = "var(--error)";
        } else {
            emailError.textContent = "";
            email.classList.remove('invalid');
            email.style.borderColor = "var(--success)";
        }
    }
    toggleBtn(); 
});


pass.addEventListener('input', () => {
    const passValue = pass.value;

    if (passValue === "") {
        passError.textContent = "";
        pass.classList.remove('invalid');
        pass.style.borderColor = "";
    } else if (passValue.length < 8) {
        passError.textContent = "Password is too weak. Must have at least 8 characters";
        pass.classList.add('invalid');
        pass.style.borderColor = "var(--error)";
    } else {
        passError.textContent = "";
        pass.classList.remove('invalid');
        pass.style.borderColor = "var(--success)";
    }
    toggleBtn(); 
});


nameInput.addEventListener('input', toggleBtn);
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const emailValid = regex.test(email.value);
    const passwordValid = pass.value.length >= 8;
    const nameValid = nameInput.value.trim() !== "";

    if (emailValid && passwordValid && nameValid) {
        showSuccessState();
    } else {
        if (!emailValid) email.classList.add('invalid');
        if (!passwordValid) pass.classList.add('invalid');
        console.log('Please correct the errors before submitting');
    }
});
toggleBtn();