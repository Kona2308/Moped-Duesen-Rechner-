import React, { useState, useRef, useEffect, useMemo } from 'react';

/**
 * Combobox / Autocomplete für große Optionslisten
 * Verhindert Performance-Probleme bei 100+ Optionen
 */
function Combobox({
  id,
  label,
  value,
  options, // [{ value, label }] oder [string]
  onChange,
  required = false,
  placeholder = 'Eingeben oder wählen...',
  help,
  disabled = false,
  filterBy = 'label', // 'label' | 'value' | 'both'
  maxResults = 50,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  // Memoisierte gefilterte Optionen
  const filteredOptions = useMemo(() => {
    if (!search) return options.slice(0, maxResults);
    
    const searchLower = search.toLowerCase();
    return options
      .filter(opt => {
        const label = opt.label || opt;
        const val = opt.value || opt;
        if (filterBy === 'label') return label.toLowerCase().includes(searchLower);
        if (filterBy === 'value') return String(val).toLowerCase().includes(searchLower);
        return label.toLowerCase().includes(searchLower) || String(val).toLowerCase().includes(searchLower);
      })
      .slice(0, maxResults);
  }, [options, search, filterBy, maxResults]);

  // Value anzeigen (für controlled input)
  const displayValue = useMemo(() => {
    if (!value) return '';
    const opt = options.find(o => (o.value || o) === value);
    return opt ? (opt.label || opt) : value;
  }, [value, options]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (inputRef.current && !inputRef.current.contains(e.target) &&
          listRef.current && !listRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleKeyDown = (e) => {
    const maxIndex = filteredOptions.length - 1;
    
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setIsOpen(true);
        setHighlightedIndex(prev => Math.min(prev + 1, maxIndex));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex(prev => Math.max(prev - 1, -1));
        break;
      case 'Enter':
        e.preventDefault();
        if (highlightedIndex >= 0 && filteredOptions[highlightedIndex]) {
          const opt = filteredOptions[highlightedIndex];
          onChange(opt.value || opt);
          setSearch('');
          setIsOpen(false);
          setHighlightedIndex(-1);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setHighlightedIndex(-1);
        break;
      case 'Tab':
        setIsOpen(false);
        setHighlightedIndex(-1);
        break;
    }
  };

  const handleInputChange = (e) => {
    const inputValue = e.target.value;
    setSearch(inputValue);
    setIsOpen(true);
    setHighlightedIndex(-1);
    // Erlaube auch Freitext-Eingabe (für manuelle Düsengrößen etc.)
    onChange(inputValue);
  };

  const handleOptionClick = (opt) => {
    onChange(opt.value || opt);
    setSearch('');
    setIsOpen(false);
    setHighlightedIndex(-1);
    inputRef.current?.focus();
  };

  const handleBlur = () => {
    // Verzögert schließen, damit Klick auf Option noch funktioniert
    setTimeout(() => setIsOpen(false), 150);
  };

  return (
    <div className="form-field" style={{ position: 'relative' }}>
      <label htmlFor={id} className="form-label">
        {label} {required && <span className="required" aria-hidden="true">*</span>}
      </label>
      
      <div className="combobox-wrapper">
        <input
          ref={inputRef}
          id={id}
          type="text"
          className="form-input combobox-input"
          value={search || displayValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => { setIsOpen(true); setHighlightedIndex(-1); }}
          onBlur={handleBlur}
          disabled={disabled}
          required={required}
          placeholder={placeholder}
          autoComplete="off"
          aria-autocomplete="list"
          aria-controls={`${id}-listbox`}
          aria-expanded={isOpen}
          aria-activedescendant={highlightedIndex >= 0 ? `${id}-option-${highlightedIndex}` : undefined}
        />
        
        {isOpen && filteredOptions.length > 0 && (
          <ul
            ref={listRef}
            id={`${id}-listbox`}
            className="combobox-dropdown"
            role="listbox"
            aria-label={label}
          >
            {filteredOptions.map((opt, index) => (
              <li
                key={opt.value || opt}
                id={`${id}-option-${index}`}
                className={`combobox-option ${index === highlightedIndex ? 'highlighted' : ''}`}
                role="option"
                aria-selected={index === highlightedIndex}
                onClick={() => handleOptionClick(opt)}
                onMouseEnter={() => setHighlightedIndex(index)}
              >
                {opt.label || opt}
              </li>
            ))}
          </ul>
        )}
        
        {isOpen && filteredOptions.length === 0 && search && (
          <div className="combobox-empty">
            Keine Treffer für „{search}“. Eingabe als Freitext möglich.
          </div>
        )}
      </div>
      
      {help && <span id={`${id}-help`} className="form-help">{help}</span>}
    </div>
  );
}

export default Combobox;