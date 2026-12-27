'use client';
import { useState, useId, useRef } from 'react';
import { ChevronDown, Check, Search } from 'lucide-react';
import { searchCountries } from '@/lib/countries';

export default function CountrySelect({ countries, country, onSelect }) {
  const id = useId(),
    toggle = useRef(null);
  const [open, setOpen] = useState(false),
    [query, setQuery] = useState(''),
    [index, setIndex] = useState(0);
  const matches = searchCountries(countries, query);
  function close() {
    setOpen(false);
    setQuery('');
    setIndex(0);
  }
  function choose(entry) {
    if (entry) onSelect(entry);
    close();
    toggle.current?.focus();
  }
  function navigate(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      choose();
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      if (matches[index]) choose(matches[index]);
      return;
    }
    if (!matches.length || !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? matches.length - 1
          : Math.max(0, Math.min(matches.length - 1, index + (event.key === 'ArrowDown' ? 1 : -1)));
    setIndex(next);
    document.getElementById(id + next)?.scrollIntoView({ block: 'nearest' });
  }
  return (
    <div
      className="country-field"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <label id={id + 'label'} htmlFor={id + 'toggle'}>
        Country or territory *
      </label>
      <button
        ref={toggle}
        id={id + 'toggle'}
        type="button"
        className="country-toggle"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => (open ? close() : setOpen(true))}
      >
        <b>{country.iso}</b>
        {country.name} <span>{country.dial}</span>
        <ChevronDown size={17} />
      </button>
      {open && (
        <div className="country-list">
          <div>
            <Search size={16} />
            <input
              autoFocus
              role="combobox"
              autoComplete="off"
              aria-label="Search countries"
              placeholder="Search name, ISO or dialing code"
              value={query}
              aria-controls={id}
              aria-expanded="true"
              aria-activedescendant={matches.length ? id + index : undefined}
              onChange={(e) => {
                setQuery(e.target.value);
                document.getElementById(id)?.scrollTo(0, 0);
                setIndex(0);
              }}
              onKeyDown={navigate}
            />
          </div>
          <ul role="listbox" id={id} aria-labelledby={id + 'label'}>
            {matches.map((c, i) => (
              <li
                id={id + i}
                role="option"
                aria-selected={c.iso === country.iso}
                key={c.iso}
                className={index === i ? 'focused' : ''}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(c)}
              >
                <b>{c.iso}</b>
                {c.name} {country.iso === c.iso && <Check size={15} />}
                <span>{c.dial}</span>
              </li>
            ))}
            {!matches.length && <li>No matches</li>}
          </ul>
        </div>
      )}
    </div>
  );
}
