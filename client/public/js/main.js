fetch("/health")
    .then(res => res.json())
    .then(data => {console.log("Health:", data);})
    .catch(err => {console.error(err)});

function login() {
    window.location.href = "/login";
}

fetch("/api/me")
    .then(res => res.json())
    .then(data => console.log("Spotify Profile:", data))
    .catch(() => console.log("Not authenticated yet"));