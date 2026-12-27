export default function PhoneInput({ country }) {
  return (
    <label>
      Phone number <small>(optional)</small>
      <span className="phone-field">
        <b aria-live="polite">{country.dial || 'Intl.'}</b>
        <input
          type="tel"
          name="phone"
          autoComplete="tel"
          maxLength={32}
          placeholder={country.dial ? 'Local number' : 'Full number with + prefix'}
        />
      </span>
    </label>
  );
}
