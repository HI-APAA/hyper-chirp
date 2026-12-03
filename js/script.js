const url = () => `http://hyperchirp.vercel-app/api/chirp`;
const form = document.querySelector("#chirp-form");
const submitButton = form.querySelector("button")

async function postChirp(payload) {
  try {
  
      const response = await fetch(url(), {
          method: 'POST',
          headers: {
              'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
      })
      if(response.ok) {
          const data = await response.json();
          console.log(data)
          handleSubmit();
      }
  } catch(error) {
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


function loading(state) {
  loader.style.opacity = state ? 1 : 0;
  submitButton.textContent = state ? 'Loading...' : 'Post chirp'
  button.disabled = state
  submitButton.disabled = state
  }

