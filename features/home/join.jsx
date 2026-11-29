import React from 'react';
import { Link, useAuth } from '@laes/runtime';
import { DirectionIcon } from '../design-system/components.jsx';

export function JoinPage() {
  const { user } = useAuth();
  return <div className="laes-join">
    <div className="laes-frame laes-join-layout">
      <header className="laes-join-head">
        <p>Liga Alfenense de E-Sports</p>
        <h1>Faça parte da LAES</h1>
        <p>Comece com o jogo que você conhece. Sua ficha ajuda as equipes a encontrar sua modalidade e posição.</p>
        <Link className="laes-action" to={user ? '/painel' : '/cadastro'}>{user ? 'Abrir meu painel' : 'Criar minha conta'}<DirectionIcon /></Link>
        {!user && <Link className="laes-text-link" to="/auth">Já tenho conta</Link>}
      </header>
      <section aria-labelledby="laes-join-steps" className="laes-join-steps">
        <h2 id="laes-join-steps">Da conta à primeira equipe</h2>
        <ol>
          <li><strong>Crie sua conta</strong><p>Cadastre-se e confirme seu acesso.</p></li>
          <li><strong>Preencha sua ficha</strong><p>Informe modalidades, funções e disponibilidade no painel.</p></li>
          <li><strong>Explore as vagas</strong><p>Envie pedidos e acompanhe seus convites no painel.</p><Link className="laes-text-link" to="/equipes">Conhecer equipes <DirectionIcon /></Link></li>
        </ol>
        <p className="laes-join-note">O cadastro demonstra interesse. A entrada em um elenco depende das vagas e da aprovação da equipe.</p>
      </section>
    </div>
    <section className="laes-join-other"><div className="laes-frame">
      <h2>Quer contribuir com a liga?</h2><p>Capitães, coaches, voluntários e parceiros também têm espaço na comunidade.</p>
      <Link className="laes-text-link" to="/contato">Falar com a LAES <DirectionIcon /></Link>
    </div></section>
  </div>;
}
