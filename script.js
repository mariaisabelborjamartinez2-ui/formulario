document.getElementById('miFormulario').addEventListener('submit', function(evento) {
    
    evento.preventDefault(); 

    
    const usuario = document.getElementById('usuario').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    
    const errorUsuario = document.getElementById('errorUsuario');
    const errorEmail = document.getElementById('errorEmail');
    const errorPassword = document.getElementById('errorPassword');
    const mensajeExito = document.getElementById('mensajeExito');

    
    let formularioValido = true;

    
    errorUsuario.style.display = 'none';
    errorEmail.style.display = 'none';
    errorPassword.style.display = 'none';
    mensajeExito.style.display = 'none';

    

    
    if (usuario === '') {
        errorUsuario.style.display = 'block';
        formularioValido = false;
    }

    
    const patronEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!patronEmail.test(email)) {
        errorEmail.style.display = 'block';
        formularioValido = false;
    }

    
    if (password.length < 8) {
        errorPassword.style.display = 'block';
        formularioValido = false;
    }

    
    if (formularioValido) {
        
        mensajeExito.style.display = 'block';
        
        
        console.log('Datos listos para enviar:', { usuario, email, password });

        
        document.getElementById('miFormulario').reset();
    }
});s