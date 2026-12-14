export const API_URL = 'https://rickandmortyapi.com/api';

export function toCharacter(c) {
  return {
    id: c.id,
    name: c.name,
    status: c.status,
    species: c.species,
    type: c.type,
    gender: c.gender,
    image: c.image,
    origin: c.origin.name,
    location: c.location.name,
    episodeCount: c.episode.length,
  };
}

export async function getCharacters({ page = 1, name = '', status = '' } = {}) {
  const params = new URLSearchParams({ page });
  if (name.trim()) params.set('name', name.trim());
  if (status) params.set('status', status);

  const response = await fetch(`${API_URL}/character?${params}`);

  if (response.status === 404) {
    return { characters: [], pages: 0, count: 0 };
  }
  if (!response.ok) {
    throw new Error(`Le serveur a répondu ${response.status}`);
  }

  const data = await response.json();
  return {
    characters: data.results.map(toCharacter),
    pages: data.info.pages,
    count: data.info.count,
  };
}

export async function getCharacter(id) {
  const notFound = `Aucun personnage ne porte l'identifiant ${id}.`;

  if (!/^\d+$/.test(id)) {
    throw new Error(notFound);
  }

  const response = await fetch(`${API_URL}/character/${id}`);
  if (response.status === 404) {
    throw new Error(notFound);
  }
  if (!response.ok) {
    throw new Error(`Le serveur a répondu ${response.status}`);
  }

  const data = await response.json();
  return toCharacter(data);
}
