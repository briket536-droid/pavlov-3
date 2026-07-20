/**
 * STUDIO IRKUTSK — Professional Form Handler
 * Версия: 2.0 (Vite Production)
 */

function formatPhoneInput(input) {
  let value = input.value.replace(/\D/g, '');
  if (value.startsWith('8')) {
    value = '7' + value.slice(1);
  }
  if (!value.startsWith('7')) {
    value = '7' + value;
  }
  value = value.slice(0, 11);

  let formatted = '+7';
  if (value.length > 1) {
    formatted += ' (' + value.slice(1, 4);
  }
  if (value.length >= 4) {
    formatted += ') ' + value.slice(4, 7);
  }
  if (value.length >= 7) {
    formatted += '-' + value.slice(7, 9);
  }
  if (value.length >= 9) {
    formatted += '-' + value.slice(9, 11);
  }
  input.value = formatted;
}

function validateName(name) {
  if (!name || name.trim().length === 0) {
    return { valid: false, message: 'Пожалуйста, введите ваше имя.' };
  }
  if (name.trim().length < 2) {
    return { valid: false, message: 'Имя должно содержать минимум 2 символа.' };
  }
  if (name.trim().length > 50) {
    return { valid: false, message: 'Имя слишком длинное (максимум 50 символов).' };
  }
  if (!/^[\p{L}\s\-]+$/u.test(name)) {
    return { valid: false, message: 'Имя может содержать только буквы, пробелы и дефисы.' };
  }
  return { valid: true };
}

function validatePhone(phone) {
  if (!phone || phone.trim().length === 0) {
    return { valid: false, message: 'Пожалуйста, введите номер телефона.' };
  }
  if (!/^(\+7|8)\d{10}$/.test(phone.replace(/\s/g, ''))) {
    return { valid: false, message: 'Введите корректный номер в формате +7 (XXX) XXX-XX-XX.' };
  }
  return { valid: true };
}

function showFieldError(input, message) {
  removeFieldError(input);
  input.classList.add('border-red-500', 'focus:border-red-500');
  input.classList.remove('border-[#A67C7C]', 'focus:border-[#A67C7C]');
  
  const errorDiv = document.createElement('div');
  errorDiv.className = 'field-error text-red-500 text-sm mt-1 font-body-md';
  errorDiv.textContent = message;
  input.parentNode.appendChild(errorDiv);
}

function removeFieldError(input) {
  input.classList.remove('border-red-500', 'focus:border-red-500');
  input.classList.add('border-[#A67C7C]', 'focus:border-[#A67C7C]');
  const error = input.parentNode.querySelector('.field-error');
  if (error) error.remove();
}

function showFormMessage(form, type, message) {
  const oldMsg = form.querySelector('.form-message');
  if (oldMsg) oldMsg.remove();

  const msgDiv = document.createElement('div');
  msgDiv.className = `form-message p-4 rounded-lg mt-4 text-center font-body-md ${
    type === 'success' 
      ? 'bg-green-50 text-green-700 border border-green-200' 
      : 'bg-red-50 text-red-700 border border-red-200'
  }`;
  msgDiv.textContent = message;
  form.appendChild(msgDiv);

  if (type === 'error') {
    setTimeout(() => msgDiv.remove(), 5000);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // FAQ Аккордеон
  document.querySelectorAll('.faq-item').forEach(item => {
    const header = item.querySelector('.faq-header');
    header.addEventListener('click', () => {
      item.classList.toggle('open');
    });
  });

  // Маска телефона
  document.querySelectorAll('input[type="tel"]').forEach(input => {
    input.addEventListener('input', (e) => {
      formatPhoneInput(e.target);
      removeFieldError(e.target);
    });
    input.addEventListener('focus', (e) => {
      if (!e.target.value) {
        e.target.value = '+7';
      }
    });
    input.addEventListener('blur', (e) => {
      const validation = validatePhone(e.target.value);
      if (!validation.valid) {
        showFieldError(e.target, validation.message);
      }
    });
  });

  // Валидация имени
  document.querySelectorAll('input[name="name"]').forEach(input => {
    input.addEventListener('input', (e) => {
      removeFieldError(e.target);
    });
    input.addEventListener('blur', (e) => {
      const validation = validateName(e.target.value);
      if (!validation.valid) {
        showFieldError(e.target, validation.message);
      }
    });
  });

  // AJAX Формы
  const ajaxForms = document.querySelectorAll('.ajax-form');
  ajaxForms.forEach(form => {
    const timeInput = form.querySelector('input[name="form_time"]');
    if (timeInput) {
      timeInput.value = Math.floor(Date.now() / 1000);
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;

      const formData = new FormData(form);
      const name = formData.get('name')?.trim() || '';
      const phone = formData.get('phone')?.trim() || '';

      let hasErrors = false;

      const nameValidation = validateName(name);
      if (!nameValidation.valid) {
        const nameInput = form.querySelector('input[name="name"]');
        showFieldError(nameInput, nameValidation.message);
        hasErrors = true;
      }

      const phoneValidation = validatePhone(phone);
      if (!phoneValidation.valid) {
        const phoneInput = form.querySelector('input[type="tel"]');
        showFieldError(phoneInput, phoneValidation.message);
        hasErrors = true;
      }

      if (hasErrors) {
        showFormMessage(form, 'error', 'Пожалуйста, исправьте ошибки в форме.');
        return;
      }

      const timeField = form.querySelector('input[name="form_time"]');
      if (timeField) {
        timeField.value = Math.floor(Date.now() / 1000);
      }

      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="inline-flex items-center gap-2">Отправка<svg class="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg></span>';

      try {
        const response = await fetch('https://formspree.io/f/mrenqgjq', {
          method: form.method,
          body: new FormData(form),
          headers: {
            'Accept': 'application/json',
            'X-Requested-With': 'XMLHttpRequest'
          }
        });

        let result;
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
          result = await response.json();
        } else {
          result = {
            status: response.ok ? 'success' : 'error',
            message: response.ok ? 'Заявка отправлена!' : 'Ошибка сервера.'
          };
        }

        if (response.ok && result.status === 'success') {
          showFormMessage(form, 'success', result.message || 'Заявка успешно отправлена! Мы перезвоним вам в течение 5 минут.');
          form.reset();
          form.querySelectorAll('.field-error').forEach(el => el.remove());
          form.querySelectorAll('input').forEach(input => {
            input.classList.remove('border-red-500');
            input.classList.add('border-[#A67C7C]');
          });
          setTimeout(() => {
            const msg = form.querySelector('.form-message');
            if (msg) msg.remove();
          }, 8000);
        } else {
          showFormMessage(form, 'error', result.message || 'Произошла ошибка при отправке. Пожалуйста, попробуйте позже.');
        }
      } catch (error) {
        console.error('Ошибка отправки формы:', error);
        showFormMessage(form, 'error', 'Ошибка соединения. Проверьте интернет и попробуйте снова, или позвоните нам: +7 (3952) 52-37-45.');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }
    });
  });
});
