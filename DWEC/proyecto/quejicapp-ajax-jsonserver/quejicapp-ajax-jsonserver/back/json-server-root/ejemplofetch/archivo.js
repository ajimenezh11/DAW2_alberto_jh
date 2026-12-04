let url = "http://localhost:3000/contactos";
let data = {username: 'example'};

fetch(url, {
    method: 'POST',
    body: JSON.stringify(data),
    headers:{
        'Content-Type': 'application/json'
    }
})
.then(res => res.json())
.catch(error => console.error('Error:', error))
.then(response => console.log('Success:', response))