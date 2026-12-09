const url = () => `https://hyperchirp.vercel.app/api/chirps`
const chirpsContainer = document.querySelector(".chirps")
const loadButton = document.querySelector(".load-data")
const form = document.querySelector("#chirp-form")
const submitButton = form?.querySelectorAll(".submit-button") ?? []
const nameInput = document.querySelectorAll('.name-input');

async function postChirp(payload) {
  try {
    const response = await fetch(url(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    })
    if (response.ok) {
      const data = await response.json()
      console.log(data)
      handleSubmit()
    }
  } catch (error) {
    console.error(error)
  }
}

form?.addEventListener("submit", (event) => {
  event.preventDefault()
  const formData = new FormData(form)
    if (!String(JSON.parse(localStorage.getItem('username') || '{}').author_name || '').trim()) {
        document.querySelector('#welcome-popup').classList.remove('hidden');
        return;
    }
    const payload = {
    author_name: String(JSON.parse(localStorage.getItem('username') || '{}').author_name).trim(),
    content: formData.get("content"),
    tag: formData.get("tag") || undefined,
    is_anonymous: formData.has("is_anonymous"),
  }
  loading(true)
  postChirp(payload)
})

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
  const { author_name, content, likes, id, tag } = chirp
  const div = document.createElement("div")
  div.classList.add(
    "chirp",
    "post-card",
    "post-card__content",
    "post-card__name-row",
  )
  const header = document.createElement("div")
  header.classList.add("post-card__header")

  const profileImage = document.createElement("img")
  profileImage.src = "assets/img/avatar-default.svg"
  profileImage.alt = "Profile picture"
  profileImage.classList.add = ("profile-image", ".post-card__skeleton-avatar")
  div.appendChild(profileImage)

  const name = document.createElement("h3")
  name.classList.add("post-card__name")
  name.textContent = author_name

  header.appendChild(name, profileImage)
  div.appendChild(header)

  const text = document.createElement("p")
  text.classList.add("post-card__text")
  text.textContent = content
  div.appendChild(text)
  const chirpTag = document.createElement("tag")
  chirpTag.textContent = tag
  console.log(tag)
  if (tag != null) {
    chirpTag.classList.add("tag")
  }

  div.appendChild(chirpTag)

  const divider = document.createElement("hr")
  divider.classList.add("divider")
  div.appendChild(divider)

  const postActions = document.createElement("div")
  postActions.classList.add("post-actions")
  div.appendChild(postActions)

  const likeButton = document.createElement("button")
  likeButton.dataset.id = id
  likeButton.classList.add("like-button", "post-action")
  likeButton.textContent = `♡ ${likes}`
  postActions.append(likeButton)

  const commentIcon = document.createElement("img")
  commentIcon.src = "assets/icons/comment.svg"
  commentIcon.alt = "Comment"

  postActions.appendChild(commentIcon)

  const saveIcon = document.createElement("img")
  saveIcon.src = "assets/icons/save.svg"
  saveIcon.alt = "save"

  postActions.appendChild(saveIcon)

  postActions.appendChild(commentIcon)

  const rechirpIcon = document.createElement("img")
  rechirpIcon.src = "assets/icons/rechirp.svg"
  rechirpIcon.alt = "rechirp"

  postActions.appendChild(rechirpIcon)

  return div
}

function renderLikes() {
  const likedPosts = JSON.parse(localStorage.getItem("liked-posts") || "{}")

  document.querySelectorAll(".like-button").forEach((like) => {
    const likedPost = likedPosts[like.dataset.id]

    if (likedPost) {
      like.classList.add(...likedPost.classList)
      like.disabled = true
      like.classList.add("is-active")
      like.textContent = like.textContent.replace(/^♡/, "♥︎")
    }
    like.addEventListener("click", () => {
      likePost(like.dataset.id, like) // runs the likePost function on the specific id and like that are associated with the button click
    })
  })
}

function renderChirps(chirps) {
  chirps.forEach((chirp) => {
    chirpsContainer.appendChild(renderCard(chirp))
  })
  renderLikes()
}

async function likePost(id, like) {
  try {
    const response = await fetch(`${url()}/${id}/like`, {
      method: "POST",
    })
    if (!response.ok) throw new Error("http", response.status)
    const data = await response.json()
    const { likes } = data
    // like.textContent = like.textContent.replace(/^♡/, "♥︎")
    like.textContent = `♥︎ ${likes}`
    like.classList.add("liked", "is-active")
    like.disabled = true
    const likedPosts = JSON.parse(localStorage.getItem("liked-posts") || "{}")
    likedPosts[like.dataset.id] = {
      id: like.dataset.id,
      classList: [...like.classList],
    }
    localStorage.setItem("liked-posts", JSON.stringify(likedPosts))
  } catch (error) {
    console.error(error)
  }
}

function loading(state) {
  if (submitButton) {
    submitButton.forEach((button) => {
      button.disabled = state
      button.textContent = state ? "Loading..." : "Post APAA"
    })
  }
  if (loadButton) {
    loadButton.disabled = state
    loadButton.innerHTML = state
      ? `<img src="assets/icons/Loading.svg"/>`
      : `<img src="assets/img/monkey-lime.svg"/>`
  }
}

function handleClick() {
  loading(true)
  while (chirpsContainer.hasChildNodes()) {
    chirpsContainer.removeChild(chirpsContainer.firstChild)
  }
  fetchChirps()
}

function handleSubmit() {
  loading(false)
  form?.reset()
  window.location.href = "index.html"
}

if (loadButton) {
  loadButton.addEventListener("click", handleClick)
}

// Save name input to local storage and display it

nameInput.forEach(nameInput => {
    nameInput.addEventListener('submit', event => {
        event.preventDefault();
        const nameData = new FormData(event.currentTarget);
        const username = {
            author_name: String(nameData.get('author_name') || '').trim()
        }
        if (!username.author_name) {
            return;
        }
    localStorage.setItem('username', JSON.stringify(username));
    getUsernameFromLocalStorage();
    if (event.currentTarget.id === 'choose-name') {
    hideWelcomePopUp(username);
    };
})
});

function getUsernameFromLocalStorage() {
    const username = JSON.parse(localStorage.getItem('username') || '{}');

    nameInput.forEach(nameInput => {
        if (nameInput.id !== 'choose-name') {
            nameInput.elements.author_name.value = username.author_name || '';
        }
    });

    displaySavedNameInDocument(username);
}

getUsernameFromLocalStorage();

function displaySavedNameInDocument(username) {
    if (!username?.author_name) {
        return;
    }
    document.querySelectorAll(".user-chip__name").forEach((span) => {
        span.textContent = username.author_name;
    });
    document.querySelectorAll(".user-chip__meta").forEach((span) => {
        span.textContent = `@${username.author_name.toLowerCase().replace(/\s/g, "")}`;
    });
}

function hideWelcomePopUp(username) {
    const chooseNameInput = document.querySelector('#choose-name');
    const welcomePopUp = document.querySelector('#welcome-popup')
        if (chooseNameInput && username?.author_name) {
            welcomePopUp.classList.add('is-hidden');
    }
}

hideWelcomePopUp(JSON.parse(localStorage.getItem('username')));


fetchChirps()
