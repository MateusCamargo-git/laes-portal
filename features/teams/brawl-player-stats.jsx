import React, { useState } from 'react';

const integer = new Intl.NumberFormat('pt-BR');

export function BrawlPlayerStats({ tag }) {
  const [player, setPlayer] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function consult() {
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/brawl-stars/player?' + new URLSearchParams({ tag }));
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setPlayer(data);
    } catch (failure) {
      setError(failure.message && !(failure instanceof SyntaxError) && !(failure instanceof TypeError)
        ? failure.message : 'Não foi possível consultar o Brawl Stars. Tente novamente.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="ap-brawl-stats">
      <button className="lt-button lt-secondary" type="button" onClick={consult} disabled={busy}>
        {busy ? 'Consultando…' : player ? 'Atualizar dados do Brawl Stars' : 'Consultar dados do Brawl Stars'}
      </button>
      {error && <p role="alert">{error}</p>}
      {player && (
        <div role="status">
          <p><strong>{player.name}</strong> · API do Brawl Stars</p>
          <dl className="pc-stats-summary">
            <div><dt>Troféus atuais</dt><dd>{integer.format(player.trophies)}</dd></div>
            <div><dt>Recorde de troféus</dt><dd>{integer.format(player.highestTrophies)}</dd></div>
            <div><dt>Vitórias 3x3</dt><dd>{integer.format(player.wins3v3)}</dd></div>
          </dl>
          <small>Consultado às {new Date(player.checkedAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</small>
        </div>
      )}
    </div>
  );
}
