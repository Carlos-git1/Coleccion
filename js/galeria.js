function upDate(previewPic) {
  console.log("El evento funciona");
  console.log("alt:", previewPic.alt);
  console.log("src:", previewPic.src);

  document.getElementById("image").innerHTML = previewPic.alt;
  document.getElementById("image").style.backgroundImage =
    "url('" + previewPic.src + "')";
}
function unDo() {
  document.getElementById("image").style.backgroundImage = "url('')";
  document.getElementById("image").innerHTML =
    "Pasa el mouse encima de una imagen y se mostrara aqui.";
}
function addTabIndex() {
  console.log("La página ha cargado: ejecutando addTabIndex() para habilitar acceso por teclado.");
  
  let images = document.querySelectorAll(".preview");
  
  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
    console.log("Atributo tabindex='0' añadido a la imagen " + (i + 1));
  }
}
