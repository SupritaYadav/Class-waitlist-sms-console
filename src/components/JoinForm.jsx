import { useState } from 'react';
import { sanitizeText, isValidPhone, normalizePhone } from '../utils/sanitize.js';

const initialErrors = { name: '', phone: '' };

export default function JoinForm({ className, onSubmit }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState(initialErrors);

  function validate(cleanName, cleanPhone) {
    const next = { name: '', phone: '' };

    if (!cleanName) {
      next.name = 'Enter the student\u2019s name.';
    } else if (cleanName.length < 2) {
      next.name = 'That name looks too short.';
    }

    if (!cleanPhone) {
      next.phone = 'Enter a phone number to text.';
    } else if (!isValidPhone(cleanPhone)) {
      next.phone = 'Use a valid number, e.g. +91 4155550142.';
    }

    return next;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const cleanName = sanitizeText(name);
    const cleanPhone = normalizePhone(sanitizeText(phone));
    const fieldErrors = validate(cleanName, cleanPhone);
    setErrors(fieldErrors);

    if (fieldErrors.name || fieldErrors.phone) {
      return;
    }

    onSubmit({ name: cleanName, phone: cleanPhone });
    setName('');
    setPhone('');
    setErrors(initialErrors);
  }

  return (
    <form className="join-form" onSubmit={handleSubmit} noValidate>
      <h3 className="join-form__title">Add to waitlist</h3>
      <p className="join-form__hint">for {className}</p>

      <div className="field">
        <label htmlFor="student-name">Student name</label>
        <input
          id="student-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'student-name-error' : undefined}
          className={errors.name ? 'field__input field__input--error' : 'field__input'}
          placeholder="Renuka Mishra"
          autoComplete="off"
        />
        {errors.name && (
          <p className="field__error" id="student-name-error" role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="student-phone">Mobile number</label>
        <input
          id="student-phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? 'student-phone-error' : undefined}
          className={errors.phone ? 'field__input field__input--error' : 'field__input'}
          placeholder="+91 4155550142"
          autoComplete="off"
        />
        {errors.phone && (
          <p className="field__error" id="student-phone-error" role="alert">
            {errors.phone}
          </p>
        )}
      </div>

      <button type="submit" className="btn btn--primary join-form__submit">
        Join waitlist
      </button>
    </form>
  );
}
