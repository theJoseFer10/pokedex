const pokemonInput = document.getElementById('pokemon-input');
const searchButton = document.getElementById('search-button');
const pokedexDisplay = document.getElementById('pokedex-display');

async function searchPokemon() {
    // Convierte a minúsculas para evitar errores de al realizar la busqueda.
    const pokemonName = pokemonInput.value.toLowerCase();
    const url = `https://pokeapi.co/api/v2/pokemon/${pokemonName}`;

    pokedexDisplay.innerHTML = '<p>Buscando...</p>'; // Muestra un mensaje de carga

    try {
        const response = await fetch(url);

        //Si la respuesta de la api no es exitosa.
        if (!response.ok) {
            pokedexDisplay.innerHTML = '<p>Pokémon no encontrado. Intenta de nuevo.</p>';
            return;
        }

        const pokemonData = await response.json();

        // Llama a una función para mostrar los datos
        displayPokemon(pokemonData);

    //Cacha los errores y los muestra en la consola, además los pone en un parrafo.
    } catch (error) {
        console.error('Error:', error);
        pokedexDisplay.innerHTML = '<p>Hubo un error al buscar el Pokémon.</p>';
    }
}

//Función para modtrar la información.
function displayPokemon(pokemonData) {
    pokedexDisplay.innerHTML = `
        <h2>${pokemonData.name}</h2>
        <img src="${pokemonData.sprites.front_default}" alt="${pokemonData.name}">
        <p><strong>ID:</strong> ${pokemonData.id}</p>
        <p><strong>Tipo:</strong> ${pokemonData.types.map(type => type.type.name).join(', ')}</p>
        <p><strong>Altura:</strong> ${pokemonData.height / 10} m</p>
        <p><strong>Peso:</strong> ${pokemonData.weight / 10} kg</p>
    `;
}

//Evento para el boton.
searchButton.addEventListener('click', searchPokemon);