const url = () => `http://hyperchirp.vercel-app/api/chirp`;
const form = document.querySelector("#chirp-form");
const submitbutton = form.querySelector("button")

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
button.addEventListener("click", handleClick);

form.addEventListener("submit", (event) => {
    event.preventDefault();
  
    const formData = new FormData(form);
  
    const payload = {
      author_name: formData.get("author_name"),
      content: formData.get("content"),
      tag: formData.get("tag"),
      is_anonymous: formData.has("is_anonymous")
    };
  
    postChirp(payload);
  });
