// ================================================
// BeruAnalytics — contact.js
// Form validation and submission
// ================================================

// ── EMAILJS SETUP ──
// To enable real email sending:
// 1. Go to emailjs.com and create a free account
// 2. Create a service and template
// 3. Replace the IDs below with your own
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';

// Initialize EmailJS
if (typeof emailjs !== 'undefined') {
    emailjs.init(EMAILJS_PUBLIC_KEY);
}

// ── VALIDATION RULES ──
const validators = {
    name: {
        validate: (value) => {
            if (!value.trim()) return 'Name is required';
            if (value.trim().length < 2) return 'Name must be at least 2 characters';
            if (value.trim().length > 50) return 'Name must be less than 50 characters';
            if (!/^[a-zA-Z\s'-]+$/.test(value)) return 'Name can only contain letters, spaces and hyphens';
            return null;
        }
    },
    email: {
        validate: (value) => {
            if (!value.trim()) return 'Email is required';
            // Regex pattern for email validation
            const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if (!emailRegex.test(value)) return 'Please enter a valid email address';
            return null;
        }
    },
    subject: {
        validate: (value) => {
            if (!value) return 'Please select a subject';
            return null;
        }
    },
    message: {
        validate: (value) => {
            if (!value.trim()) return 'Message is required';
            if (value.trim().length < 20) return 'Message must be at least 20 characters';
            if (value.trim().length > 500) return 'Message must be less than 500 characters';
            return null;
        }
    }
};

// ── FIELD VALIDATION ──
function validateField(fieldId) {
    const field = document.getElementById(fieldId);
    const group = document.getElementById(`${fieldId}Group`);
    const errorEl = document.getElementById(`${fieldId}Error`);
    const iconEl = document.getElementById(`${fieldId}Icon`);

    if (!field || !group || !validators[fieldId]) return true;

    const error = validators[fieldId].validate(field.value);

    if (error) {
        group.classList.remove('valid');
        group.classList.add('invalid');
        if (errorEl) errorEl.textContent = error;
        if (iconEl) iconEl.textContent = '❌';
        return false;
    } else {
        group.classList.remove('invalid');
        group.classList.add('valid');
        if (errorEl) errorEl.textContent = '';
        if (iconEl) iconEl.textContent = '✅';
        return true;
    }
}

// ── REAL-TIME VALIDATION ──
['name', 'email', 'subject', 'message'].forEach(fieldId => {
    const field = document.getElementById(fieldId);
    if (!field) return;

    // Validate on blur (when user leaves the field)
    field.addEventListener('blur', () => {
        validateField(fieldId);
    });

    // Clear error while typing
    field.addEventListener('input', () => {
        const group = document.getElementById(`${fieldId}Group`);
        if (group && group.classList.contains('invalid')) {
            validateField(fieldId);
        }
    });
});

// ── CHARACTER COUNTER ──
const messageField = document.getElementById('message');
const charCount = document.getElementById('charCount');

if (messageField && charCount) {
    messageField.addEventListener('input', () => {
        const count = messageField.value.length;
        const max = 500;
        charCount.textContent = `${count}/${max}`;

        charCount.classList.remove('warning', 'danger');
        if (count > max * 0.8) charCount.classList.add('warning');
        if (count > max * 0.95) charCount.classList.add('danger');
    });
}

// ── PREFILL FROM PRICING LINKS ──
const pricingMessages = {
    pro: {
        subject: 'BeruAnalytics Pro',
        message: 'Hi Felix, I would like to subscribe to the BeruAnalytics Pro plan. Please share the next steps.'
    },
    business: {
        subject: 'BeruAnalytics Business',
        message: 'Hi Felix, I would like to talk about the BeruAnalytics Business plan for my organization. Please share the next steps.'
    }
};

const planParam = new URLSearchParams(window.location.search).get('plan');

if (planParam && pricingMessages[planParam]) {
    const subjectField = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const selectedPlan = pricingMessages[planParam];

    if (subjectField) {
        subjectField.value = selectedPlan.subject;
        validateField('subject');
    }

    if (messageInput) {
        messageInput.value = selectedPlan.message;
        messageInput.dispatchEvent(new Event('input'));
        validateField('message');
    }
}

// ── FORM SUBMISSION ──
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const submitText = document.getElementById('submitText');
const submitSpinner = document.getElementById('submitSpinner');
const formSuccess = document.getElementById('formSuccess');
const sendAnotherBtn = document.getElementById('sendAnotherBtn');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Validate all fields
        const fields = ['name', 'email', 'subject', 'message'];
        const isValid = fields.every(field => validateField(field));

        if (!isValid) {
            // Shake the form
            contactForm.style.animation = 'shake 0.4s ease';
            setTimeout(() => {
                contactForm.style.animation = '';
            }, 400);

            // Show toast
            if (typeof showToast === 'function') {
                showToast('❌ Please fix the errors above', 'error');
            }
            return;
        }

        // Show loading state
        submitBtn.disabled = true;
        submitText.textContent = 'Sending...';
        submitSpinner.classList.remove('hidden');

        // Collect form data
        const formData = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value.trim(),
            budget: document.getElementById('budget').value || 'Not specified',
            timestamp: new Date().toLocaleString('en-KE', {
                timeZone: 'Africa/Nairobi'
            })
        };

        try {
            // Try EmailJS if configured
            if (EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID' &&
                typeof emailjs !== 'undefined') {

                await emailjs.send(
                    EMAILJS_SERVICE_ID,
                    EMAILJS_TEMPLATE_ID,
                    {
                        from_name: formData.name,
                        from_email: formData.email,
                        subject: formData.subject,
                        message: formData.message,
                        budget: formData.budget,
                        timestamp: formData.timestamp,
                        to_email: 'berufelix42@gmail.com'
                    }
                );
            } else {
                // Fallback — simulate sending for demo
                await new Promise(resolve => setTimeout(resolve, 1500));
                console.log('Form data:', formData);
                // Open mailto as fallback
                const mailtoUrl = `mailto:berufelix42@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\nBudget: ${formData.budget}\n\nMessage:\n${formData.message}`)}`;
                window.location.href = mailtoUrl;
            }

            // Show success
            contactForm.style.display = 'none';
            formSuccess.classList.remove('hidden');

            if (typeof showToast === 'function') {
                showToast('✅ Message sent successfully!');
            }

            // Save to localStorage
            const submissions = JSON.parse(
                localStorage.getItem('beruanalytics_submissions') || '[]'
            );
            submissions.push({
                ...formData,
                id: Date.now()
            });
            localStorage.setItem(
                'beruanalytics_submissions',
                JSON.stringify(submissions)
            );

        } catch (error) {
            console.error('Form error:', error);

            // Reset button
            submitBtn.disabled = false;
            submitText.textContent = '📨 Send Message';
            submitSpinner.classList.add('hidden');

            if (typeof showToast === 'function') {
                showToast('❌ Failed to send. Please email directly.', 'error');
            }

            // Open mailto as fallback
            setTimeout(() => {
                window.location.href = `mailto:berufelix42@gmail.com?subject=Message from ${formData.name}`;
            }, 2000);
        }
    });
}

// Reset form
if (sendAnotherBtn) {
    sendAnotherBtn.addEventListener('click', () => {
        contactForm.reset();
        contactForm.style.display = 'block';
        formSuccess.classList.add('hidden');
        submitBtn.disabled = false;
        submitText.textContent = '📨 Send Message';
        submitSpinner.classList.add('hidden');

        // Clear validation states
        document.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('valid', 'invalid');
        });
        document.querySelectorAll('.field-error').forEach(el => {
            el.textContent = '';
        });
        document.querySelectorAll('.input-icon').forEach(el => {
            el.textContent = '';
        });
    });
}
