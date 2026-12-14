// Toutes les requêtes vers l'API Disney sont ici
const API_URL = 'https://api.disneyapi.dev';

// Liste des personnages (avec pagination et recherche par nom)
export async function getCharacters(page, name) {
  let url = `${API_URL}/character?page=${page}&pageSize=20`;
  if (name) {
    url += `&name=${encodeURIComponent(name)}`;
  }

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Le serveur a répondu ${response.status}`);
  }
  const json = await response.json();

  // Quand il n'y a qu'un seul résultat, l'API renvoie parfois un objet au lieu d'un tableau
  let characters = json.data;
  if (!characters) {
    characters = [];
  } else if (!Array.isArray(characters)) {
    characters = [characters];
  }

  return {
    characters: characters,
    totalPages: json.info?.totalPages || 1,
  };
}

// Un seul personnage grâce à son id
export async function getCharacter(id) {
  const response = await fetch(`${API_URL}/character/${id}`);
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`Le serveur a répondu ${response.status}`);
  }
  const json = await response.json();

  // Si l'id n'existe pas, l'API peut renvoyer un tableau vide ou un objet sans _id
  if (!json.data || Array.isArray(json.data) || !json.data._id) {
    return null;
  }
  return json.data;
}
