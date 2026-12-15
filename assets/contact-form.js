/**
 * Contact form: show inline errors instead of the browser's pop-up bubbles.
 * The rules live on the fields themselves (required, type, pattern) in
 * sections/contact-form.liquid, so the form still validates if this script
 * doesn't load. Messages come from each field's data-error-* attributes.
 */
(function () {
  const form = document.getElementById('ContactForm');
  if (!form) return;

  const fields = Array.from(form.querySelectorAll('[data-validate]'));
  form.noValidate = true;

  function errorMessage(field) {
    // A required field holding only spaces counts as empty.
    if (field.required && !field.value.trim()) return field.dataset.errorRequired || '';
    if (field.validity.valid) return '';
    if (field.validity.valueMissing) return field.dataset.errorRequired || '';
    return field.dataset.errorInvalid || '';
  }

  function validate(field) {
    const message = errorMessage(field);
    const error = document.getElementById(`${field.id}-error`);

    if (message) {
      field.setAttribute('aria-invalid', 'true');
      if (error) {
        error.querySelector('.contact__field-error-text').textContent = message;
        error.hidden = false;
        field.setAttribute('aria-describedby', error.id);
      }
    } else {
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
      if (error) error.hidden = true;
    }

    return !message;
  }

  fields.forEach((field) => {
    // Check a field when the shopper leaves it, but not while they're still typing,
    // unless it's already showing an error (then clear it as soon as it's fixed).
    field.addEventListener('blur', () => {
      if (field.value.trim() || field.hasAttribute('aria-invalid')) validate(field);
    });
    field.addEventListener('input', () => {
      if (field.hasAttribute('aria-invalid')) validate(field);
    });
  });

  form.addEventListener('submit', (event) => {
    const invalid = fields.filter((field) => !validate(field));
    if (!invalid.length) return;

    event.preventDefault();
    invalid[0].focus();
  });
})();
