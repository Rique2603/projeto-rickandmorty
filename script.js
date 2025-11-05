const API_URL = "https://rickandmortyapi.com/api/character";

const cardsContainer = document.getElementById("cards");
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const statusEl = document.getElementById("status");

// Função para buscar personagens
async function fetchCharacters(name = "") {
  try {
    statusEl.textContent = "Carregando...";
    cardsContainer.innerHTML = "";

    const response = await fetch(`${API_URL}?name=${name}`);
    if (!response.ok) throw new Error("Erro na API");

    const data = await response.json();
    statusEl.textContent = "";

    data.results.forEach(personagem => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${personagem.image}" alt="${personagem.name}">
        <h3>${personagem.name}</h3>
        <p>${personagem.status} - ${personagem.species}</p>
      `;

      cardsContainer.appendChild(card);
    });
  } catch (error) {
    statusEl.textContent = "Personagem não encontrado 😢";
  }
}

// Ao clicar no botão "Buscar"
searchBtn.addEventListener("click", () => {
  const nome = searchInput.value.trim();
  fetchCharacters(nome);
});

// Carregar personagens automaticamente ao abrir a página
fetchCharacters();
