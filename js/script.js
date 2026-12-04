const url = () => `https://hyperchirp.vercel.app/api/chirps`
const chirpsContainer = document.querySelector(".chirps")
const button = document.querySelector(".load-data")
const loader = document.querySelector(".loader")
const form = document.querySelector("#chirp-form");
const submitButton = form.querySelectorAll("#submit-button");

async function postChirp(payload) {
	try {
		const response = await fetch(url(), {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(payload),
		});
		if (response.ok) {
			const data = await response.json();
			console.log(data);
			handleSubmit();
		}
	} catch (error) {
		console.error(error);
	}
}

form.addEventListener("submit", (event) => {
	event.preventDefault();
	const formData = new FormData(form);
	const payload = {
		author_name: formData.get("author_name"),
		content: formData.get("content"),
		tag: formData.get("tag") || undefined,
		is_anonymous: formData.has("is_anonymous"),
	};
	loading(true);
	postChirp(payload);
});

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
  const likeButton = document.createElement('button');
  likeButton.dataset.id = id;
  likeButton.classList.add('like-button');
  likeButton.textContent = `♡ ${likes}`;
  div.append(likeButton);
    
  return div
}

function renderLikes() {
    const likedPosts = JSON.parse(localStorage.getItem('liked-posts') || '{}');

    document.querySelectorAll('.like-button').forEach((like) => {
        const likedPost = likedPosts[like.dataset.id];

        if (likedPost) {
            like.classList.add(...likedPost.classList);
            like.disabled = true;
        }

        like.addEventListener('click', () => {
            likePost(like.dataset.id, like); // runs the likePost function on the specific id and like that are associated with the button click 
        });
    })
}

function renderChirps (chirps) {
    chirps.forEach(chirp => {
        chirpsContainer.appendChild(renderCard(chirp))
    })
    renderLikes()
}

async function likePost(id, like) {
    try {
        const response = await fetch(`${url()}/${id}/like`,
        {
            method: 'POST'
        }
    )
    if (!response.ok) throw new Error ("http", response.status);
    const postObject = await response.json();
    like.textContent = `♥︎ ${postObject.likes}`;
    like.classList.add('liked');
    like.disabled = true;
    const likedPosts = JSON.parse(localStorage.getItem('liked-posts') || '{}');
    likedPosts[like.dataset.id] = {
        id: like.dataset.id,
        classList: [...like.classList]
    };
    localStorage.setItem('liked-posts', JSON.stringify(likedPosts));
    
    } catch (error) {
        console.error(error);
}
}

function loading(state) {
	loader.style.opacity = state ? 1 : 0;
    submitButton.forEach(button => {
        button.textContent = state ? "Loading..." : "Post chirp";
        button.disabled = state;
    })
    button.disabled = state;
	
}

function handleClick() {
  loading(true)
  chirpsContainer.innerHTML = ""
  fetchChirps()
}

button.addEventListener("click", handleClick)
