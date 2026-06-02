const button = document.getElementById('pingButton');
button.addEventListener('click', () => {
    fetch('http://192.168.1.24:13378/ping')
});