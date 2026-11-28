import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { WikiLink } from '../app/navigation.jsx';
import { useLanguage } from '../app/language.jsx';
import { ApiProblem, Card, Empty, Heading, Loading, Media, Missing, Partial, searchable } from '../components/Shared.jsx';
import { filmsById } from '../data/films.js';
import { useApi } from '../services/useApi.js';

export function People() {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(12);
  const { data, error, loading, retry } = useApi('/api/people');
  const people = data?.people.filter((person) => searchable(person.name).includes(searchable(query))) ?? [];
  return <section className="frame page">
    <WikiLink className="back-link" to="/filmler">{t('Filmler', 'Films')}</WikiLink>
    <Heading subtitle={t('Wiki’deki filmlerin oyuncu ve seslendirme kadroları.', 'The actors and voice performers in the films covered by this wiki.')}>{t('Oyuncular ve Seslendirenler', 'Actors and Voice Cast')}</Heading>
    <div className="catalog-toolbar"><div className="filter-field"><label htmlFor="people-query">{t('Kadroda ara', 'Search the cast')}</label><input id="people-query" type="search" value={query} onChange={(event) => { setQuery(event.target.value); setLimit(12); }} /></div></div>
    {loading && <Loading label={t('Kadro yükleniyor', 'Loading cast')} />}
    {error && <ApiProblem error={error} retry={retry} />}
    {data && <>
      <Partial count={data.missing.length} retry={retry} />
      {!people.length && <Empty reset={() => setQuery('')}>{t('Aramana uygun kişi bulunamadı.', 'No people match your search.')}</Empty>}
      <div className="catalog-grid">{people.slice(0, limit).map((person) => <Card key={person.id} title={person.name} image={person.portrait}
        description={[...new Set(person.roles.map((role) => role.character).filter(Boolean))].slice(0, 3).join(' · ')}
        meta={[...new Set(person.roles.map((role) => role.animated ? t('Seslendiren', 'Voice actor') : t('Oyuncu', 'Actor')))].join(' · ')} to={`/oyuncular/${person.id}`} />)}</div>
      {people.length > limit && <button className="button button-quiet load-more" type="button" onClick={() => setLimit(limit + 12)}>{t('Daha fazla göster', 'Show more')}</button>}
    </>}
  </section>;
}

export function Person() {
  const { t } = useLanguage();
  const { id } = useParams();
  const valid = /^[1-9]\d{0,9}$/.test(id) && Number(id) <= 2147483647;
  const { data: person, error, loading, retry } = useApi(valid ? `/api/person?id=${id}` : null);
  if (!valid || ['NOT_FOUND', 'INVALID_ID'].includes(error)) return <Missing title={t('Kişi bulunamadı', 'Person not found')} back="/oyuncular" />;
  return <article className="frame page">
    <WikiLink to="/oyuncular" className="back-link">{t('Oyuncular ve Seslendirenler', 'Actors and Voice Cast')}</WikiLink>
    {!person && <Heading>{t('Kişi profili', 'Cast Profile')}</Heading>}
    {loading && <Loading label={t('Kişi bilgileri yükleniyor', 'Loading profile')} detail />}
    {error && <ApiProblem error={error} retry={retry} />}
    {person && <>
      <div className="detail-grid profile-grid">
        <Media src={person.portrait} alt={t(`${person.name} portresi`, `Portrait of ${person.name}`)} eager />
        <div className="detail-copy"><Heading>{person.name}</Heading>
          {person.biography && <p lang={person.biographyLanguage}>{person.biography}</p>}
          <section className="detail-section"><h2>{t('Wiki’deki Rolleri', 'Roles in This Wiki')}</h2><ul className="link-list">
            {person.roles.map((role) => <li key={`${role.filmId}-${role.character}`}><WikiLink to={`/filmler/${role.filmId}`}>{filmsById[role.filmId].label}</WikiLink>
              {role.character && <span> · {role.character}</span>} <span className="muted">({role.animated ? t('Seslendiren', 'Voice actor') : t('Oyuncu', 'Actor')})</span></li>)}
          </ul></section>
        </div>
      </div>
    </>}
  </article>;
}
