const url = () => `https://hyperchirp.vercel.app/api/chirps`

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
