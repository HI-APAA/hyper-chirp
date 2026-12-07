const nameInput = document.querySelectorAll('.name-input');

// Save name input to local storage and display it

nameInput.forEach(nameInput => {
    nameInput.addEventListener('submit', event => {
        event.preventDefault();
        const nameData = new FormData(event.currentTarget);
        const username = {
            author_name: String(nameData.get('author_name') || '').trim()
        }
        if (!username.author_name) {
            alert('Please enter a name.');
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
    let displayUsername = document.querySelector('#saved-username');
    if (!username?.author_name) {
        return;
        }
    if (!displayUsername) {
        displayUsername = document.createElement('h2');
        displayUsername.id = 'saved-username';
        document.body.append(displayUsername);
    }
    displayUsername.textContent = username.author_name;
}

function hideWelcomePopUp(username) {
    const chooseNameInput = document.querySelector('#choose-name');
    const welcomePopUp = document.querySelector('#welcome-popup')
        if (chooseNameInput && username?.author_name) {
            welcomePopUp.classList.add('hidden');
    }
}

hideWelcomePopUp(JSON.parse(localStorage.getItem('username')));

form.addEventListener('submit', event => {
    event.preventDefault();
    const formData = new FormData(form);
    if (!String(JSON.parse(localStorage.getItem('username') || '{}').author_name || '').trim()) {
        document.querySelector('#welcome-popup').classList.remove('hidden');
        alert('Please choose a name before posting.');
        return;
    }
    const payload = {
        author_name: String(JSON.parse(localStorage.getItem('username') || '{}').author_name).trim(),
        content: formData.get('content'),
        tag: formData.get('tag') || undefined,
        is_anonymous: formData.has('is_anonymous'),
    };
    loading(true);
    postChirp(payload);
})

button.addEventListener('click', handleClick);

