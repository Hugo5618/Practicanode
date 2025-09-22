var socket = io();
var persona = document.getElementById('persona');
var appChat = document.getElementById('appChat');
var panelBienvenida = document.getElementById('panel-bienvenida');
var usuario = document.getElementById('usuario');
var mensaje = document.getElementById('mensaje');
var btnEnviar = document.getElementById('btnEnviar');
var escribiendoMensaje = document.getElementById('escribiendo-mensaje');
var output = document.getElementById('output');

btnEnviar.addEventListener('click', function(){
    if(mensaje.value != ""){
        socket.emit('chat', {
            mensaje: mensaje.value,
            usuario: usuario.value
        });
    }
    mensaje.value = "";
});

mensaje.addEventListener('keypress', function(){
    if(persona.value != ""){
        socket.emit('typing',{
            nombre : usuario.value,
            texto: mensaje.value
        });
    }
});

socket.on('chat', function(data){
    escribiendoMensaje.innerHTML = "";
    output.innerHTML += '<p><strong>' + data.usuario + ': </strong>' + data.mensaje + '</p>';
});

socket.on('typing', function(data){
    if(data.texto != ""){
        escribiendoMensaje.innerHTML = '<p><em>' + data.nombre + ' está escribiendo un mensaje...</em></p>';
    } else {
        escribiendoMensaje.innerHTML = "";
    }  
});

function iniciarChat(){
    if(persona.value != ""){
        panelBienvenida.style.display = "none";
        appChat.style.display = "block";
        var nombreDeUsuario = persona.value;
        usuario.value = nombreDeUsuario;
        usuario.readOnly = true;
    }
}