import React, { useId } from 'react';

export function normalizeBrawlTag(value) {
  const tag = (value ?? '').trim().toUpperCase();
  return /^#[0289PYLQGRJCUV]{3,15}$/.test(tag) ? tag : '';
}

export function BrawlTagInput({ value, onChange, disabled }) {
  const hintId = useId();
  return <label className="ar-field lt-field">
    <span>Player Tag do Brawl Stars *</span>
    <input type="text" required maxLength={16} autoComplete="off" autoCapitalize="characters"
      spellCheck={false} aria-describedby={hintId} placeholder="#80YQPJRYQ2"
      value={value} disabled={disabled} onChange={event => onChange(event.target.value)}/>
    <small id={hintId}>No Brawl Stars, abra seu perfil e copie a tag que começa com #. Ela aparece no seu perfil público da LAES.</small>
  </label>;
}
