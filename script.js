
function upDate(previewPic) {
    console.log("Mouse over image");
    console.log("Alt text:", previewPic.alt);
    console.log("Image source:", previewPic.src);

    let image = document.getElementById("image");

    image.innerHTML = previewPic.alt;

    image.style.backgroundImage = "url('" + previewPic.src + "')";
}

function undo() {
    console.log("Mouse left image");

    let image = document.getElementById("image");

    image.style.backgroundImage = "url('')";

    image.innerHTML = "Hover over an image below to display here.";
}
