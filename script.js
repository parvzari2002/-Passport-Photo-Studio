const API_KEY = "AGnrMdzdNGom9F9tsqkYuQD2"; // temporary

async function removeBg(file) {
    const formData = new FormData();
    formData.append("image_file", file);

    const response = await fetch("https://api.remove.bg/v1.0/removebg", {
        method: "POST",
        headers: {
            "X-Api-Key": API_KEY
        },
        body: formData
    });

    const blob = await response.blob();
    return URL.createObjectURL(blob);
}

async function processImages() {
    const files = document.getElementById("upload").files;
    const preview = document.getElementById("preview");
    preview.innerHTML = "";

    for (let file of files) {
        const bgRemoved = await removeBg(file);

        const img = new Image();
        img.src = bgRemoved;

        img.onload = () => {
            const canvas = document.createElement("canvas");
            canvas.width = 300;  // passport size ratio
            canvas.height = 400;

            const ctx = canvas.getContext("2d");

            ctx.fillStyle = "white";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

            const finalImg = document.createElement("img");
            finalImg.src = canvas.toDataURL();
            finalImg.classList.add("photo");

            preview.appendChild(finalImg);
        };
    }
}

function downloadPrint() {
    const images = document.querySelectorAll(".photo");

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    const cols = 3;
    const rows = Math.ceil(images.length / cols);

    canvas.width = cols * 300;
    canvas.height = rows * 400;

    let x = 0, y = 0;

    images.forEach((img, index) => {
        const image = new Image();
        image.src = img.src;

        image.onload = () => {
            ctx.drawImage(image, x * 300, y * 400, 300, 400);

            x++;
            if (x === cols) {
                x = 0;
                y++;
            }
        };
    });

    setTimeout(() => {
        const link = document.createElement("a");
        link.download = "passport-photos.png";
        link.href = canvas.toDataURL();
        link.click();
    }, 2000);
}