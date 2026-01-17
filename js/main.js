window.onload = function() {
    const formulario = document.getElementById('loginForm');
    
    if (formulario) {
        formulario.onsubmit = function(event) {
            event.preventDefault();
            window.location.href = "menu.html";
            return false;
        };
    }
};