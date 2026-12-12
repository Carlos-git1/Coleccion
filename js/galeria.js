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
