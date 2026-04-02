// QR
function generateQR() {
    let input = document.getElementById("qr-input").value;
    let qr = document.getElementById("qrcode");
    let container = document.getElementById("qr-result-container");

    if (!input) {
        alert("Enter something!");
        return;
    }

    qr.innerHTML = "";

    new QRCode(qr, {
        text: input,
        width: 180,
        height: 180
    });

    container.classList.remove("hidden");

    // FIX: download button inside function
    document.getElementById("download-qr").onclick = function () {
        let canvas = qr.querySelector("canvas");
        let img = qr.querySelector("img");

        let link = document.createElement("a");

        if (canvas) {
            link.href = canvas.toDataURL("image/png");
        } else if (img) {
            link.href = img.src;
        } else {
            alert("QR not ready!");
            return;
        }

        link.download = "qr.png";
        link.click();
    };
}


// PASSWORD
function generatePassword() {
    let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
    let pass = "";

    for (let i = 0; i < 12; i++) {
        pass += chars[Math.floor(Math.random() * chars.length)];
    }

    document.getElementById("pw-output").value = pass;
}


// URL
function shortenURL() {
    let url = document.getElementById("url-input").value;

    if (!url) {
        alert("Enter URL");
        return;
    }

    let short = "axiomx/" + Math.random().toString(36).substring(7);

    document.getElementById("short-url").innerText = short;
    document.getElementById("short-result-container").classList.remove("hidden");
}


// COPY
function copyToClipboard(id) {
    let el = document.getElementById(id);
    let text = el.value || el.innerText;

    if (!text) return alert("Nothing to copy");

    navigator.clipboard.writeText(text);
    alert("Copied!");
}