const url = () => `https://hyperchirp.vercel.app/api/chirps`
const chirpsContainer = document.querySelector(".chirps")
const button = document.querySelector(".load-data")
const loader = document.querySelector(".loader")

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
  const name = document.createElement("h3")
  name.textContent = author_name
  div.appendChild(name)
  const text = document.createElement("p")
  text.textContent = content
  div.appendChild(text)
  return div
}

function renderChirps(chirps) {
  chirps.forEach((chirp) => {
    chirpsContainer.appendChild(renderCard(chirp))
  })
}

function loading(state) {
  loader.style.opacity = state ? 1 : 0
  button.disabled = state
}

function handleClick() {
  loading(true)
  chirpsContainer.innerHTML = ""
  fetchChirps()
}

button.addEventListener("click", handleClick)
