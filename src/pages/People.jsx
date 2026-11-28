import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { WikiLink } from '../app/navigation.jsx';
import { ApiProblem, Card, Empty, Heading, Loading, Media, Missing, Partial, searchable } from '../components/Shared.jsx';
import { filmsById } from '../data/films.js';
import { useApi } from '../services/useApi.js';

const title = 'Oyuncular ve Seslendirenler';

export function People() {
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(12);
  const { data, error, loading, retry } = useApi('/api/people');
  const people = data?.people.filter((person) => searchable(person.name).includes(searchable(query))) ?? [];
  return <section className="frame page">
    <WikiLink className="back-link" to="/filmler">Filmler</WikiLink>
    <Heading subtitle="Wiki’deki filmlerin oyuncu ve seslendirme kadroları.">{title}</Heading>
    <div className="catalog-toolbar"><div className="filter-field"><label htmlFor="people-query">Kadroda ara</label><input id="people-query" type="search" value={query} onChange={(event) => { setQuery(event.target.value); setLimit(12); }} /></div></div>
    {loading && <Loading label="Kadro yükleniyor" />}
    {error && <ApiProblem error={error} retry={retry} />}
    {data && <>
      <Partial count={data.missing.length} retry={retry} />
      {!people.length && <Empty reset={() => setQuery('')}>Aramana uygun kişi bulunamadı.</Empty>}
      <div className="catalog-grid">{people.slice(0, limit).map((person) => <Card key={person.id} title={person.name} image={person.portrait}
        description={[...new Set(person.roles.map((role) => role.character).filter(Boolean))].slice(0, 3).join(' · ')}
        meta={[...new Set(person.roles.map((role) => role.animated ? 'Seslendiren' : 'Oyuncu'))].join(' · ')} to={`/oyuncular/${person.id}`} />)}</div>
      {people.length > limit && <button className="button button-quiet load-more" type="button" onClick={() => setLimit(limit + 12)}>Daha fazla göster</button>}
    </>}
  </section>;
}

export function Person() {
  const { id } = useParams();
  const valid = /^[1-9]\d{0,9}$/.test(id) && Number(id) <= 2147483647;
  const { data: person, error, loading, retry } = useApi(valid ? `/api/person?id=${id}` : null);
  if (!valid || ['NOT_FOUND', 'INVALID_ID'].includes(error)) return <Missing title="Kişi bulunamadı" back="/oyuncular" />;
  return <article className="frame page">
    <WikiLink to="/oyuncular" className="back-link">{title}</WikiLink>
    {!person && <Heading>Kişi profili</Heading>}
    {loading && <Loading label="Kişi bilgileri yükleniyor" detail />}
    {error && <ApiProblem error={error} retry={retry} />}
    {person && <>
      <div className="detail-grid profile-grid">
        <Media src={person.portrait} alt={`${person.name} portresi`} eager />
        <div className="detail-copy"><Heading>{person.name}</Heading>
          {person.biography && <p lang={person.biographyLanguage}>{person.biography}</p>}
          <section className="detail-section"><h2>Wiki’deki Rolleri</h2><ul className="link-list">
            {person.roles.map((role) => <li key={`${role.filmId}-${role.character}`}><WikiLink to={`/filmler/${role.filmId}`}>{filmsById[role.filmId].label}</WikiLink>
              {role.character && <span> · {role.character}</span>} <span className="muted">({role.animated ? 'Seslendiren' : 'Oyuncu'})</span></li>)}
          </ul></section>
        </div>
      </div>
    </>}
  </article>;
}
