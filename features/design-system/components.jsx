import React from 'react';
import { Link } from '@laes/runtime';

export function DirectionIcon({ size = 18 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>;
}

export function SectionHeading({ id, title, to, label }) {
  return <div className="laes-section-heading">
    <h2 id={id}>{title}</h2>
    {to && <Link className="laes-text-link" to={to}>{label}<DirectionIcon /></Link>}
  </div>;
}

export function QueryMessage({ query, subject, empty }) {
  if (query.isPending) return <p className="laes-state" role="status">Carregando {subject}…</p>;
  if (query.isError) return <p className="laes-state" role="status">Não foi possível carregar {subject}. <button type="button" onClick={() => query.refetch()}>Tentar novamente</button></p>;
  return query.data?.length ? null : <p className="laes-state">{empty}</p>;
}
