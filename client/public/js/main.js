fetch("/health")
    .then(res => res.json())
    .then(data => {console.log("Health:", data);})
    .catch(err => {console.error(err)});