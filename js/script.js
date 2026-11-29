const url = () => `https://hyperchirp.vercel.app/api/chirps`
const chirpsContainer = document.querySelector(".chirps")
async function fetchChirps() {
  try {
    const response = await fetch(url())
    if (!response.ok) throw new Error("http", response.status)
    const chirps = await response.json()
    renderChirps(chirps)
    loading(false)
  } catch (error) {
    console.error(error)
  }
}
function renderCard(chirp) {
  const { author_name, content, likes, id } = chirp
  const div = document.createElement("div")
  div.classList.add("chirp")
  div.innerHTML = `
            <h3>${author_name}</h3>
            <p>${content}</p>    
            `
  return div
}

function renderChirps(chirps) {
  chirps.forEach((chirp) => {
    chirpsContainer.appendChild(renderCard(chirp))
  })
}
