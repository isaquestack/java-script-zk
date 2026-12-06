function carregar() {
    var msg = document.getElementById('msg')
    var img = document.getElementById('imagem')
    var data = new Date()
    var hora = data.getHours()
    msg.innerHTML = `Agora são ${hora} horas.`
    if(hora >= 0 && hora < 12){
        // Bondia
        img.src = 'manha.png'
        document.body.style.background ='#F5E9B4'
    }else if(hora >= 12 && hora <= 18){
        // Boa tarde
        img.src = 'tarde.png'
        document.body.style.background = '#FFBA51'
    }else{
        // Boa noite
        img.src = 'noite.png'
        document.body.style.background = '#2B3958'
    }
}
