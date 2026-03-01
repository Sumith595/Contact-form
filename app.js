// grab elements once
const form = document.querySelector('#contact-form');
const firstName = form.querySelector('#first-name');
const lastName = form.querySelector('#last-name');
const email = form.querySelector('#email');
const messageEl = form.querySelector('#message');
const consentEl = form.querySelector('#consent');

const firstNameError = form.querySelector('#first-name-error');
const lastNameError = form.querySelector('#last-name-error');
const emailError = form.querySelector('#email-error');
const queryError = form.querySelector('#query-error');
const messageError = form.querySelector('#message-error');
const consentError = form.querySelector('#consent-error');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    // first name
    if (firstName.value.trim() === '') {
        firstNameError.style.display = 'block';
        firstName.setAttribute('aria-invalid', 'true');
        valid = false;
    } else {
        firstNameError.style.display = 'none';
        firstName.removeAttribute('aria-invalid');
    }

    // last name
    if (lastName.value.trim() === '') {
        lastNameError.style.display = 'block';
        lastName.setAttribute('aria-invalid', 'true');
        valid = false;
    } else {
        lastNameError.style.display = 'none';
        lastName.removeAttribute('aria-invalid');
    }

    // email
    if (email.value.trim() === '' || !email.checkValidity()) {
        emailError.style.display = 'block';
        email.setAttribute('aria-invalid', 'true');
        valid = false;
    } else {
        emailError.style.display = 'none';
        email.removeAttribute('aria-invalid');
    }

    // query type
    const checkedRadio = form.querySelector('input[name="query-type"]:checked');
    if (!checkedRadio) {
        queryError.style.display = 'block';
        valid = false;
    } else {
        queryError.style.display = 'none';
    }

    // message
    if (messageEl.value.trim() === '') {
        messageError.style.display = 'block';
        messageEl.setAttribute('aria-invalid', 'true');
        valid = false;
    } else {
        messageError.style.display = 'none';
        messageEl.removeAttribute('aria-invalid');
    }

    // consent
    if (!consentEl.checked) {
        consentError.style.display = 'block';
        valid = false;
    } else {
        consentError.style.display = 'none';
    }

    if (valid) {
        // gather and store data
        const formData = {
            firstName: firstName.value.trim(),
            lastName: lastName.value.trim(),
            email: email.value.trim(),
            queryType: checkedRadio ? checkedRadio.value : '',
            message: messageEl.value.trim(),
            consent: consentEl.checked
        };
        localStorage.setItem('contactFormData', JSON.stringify(formData));

        // show success message and hide form
        document.querySelector('.message-sent').hidden = false;
    }
});

