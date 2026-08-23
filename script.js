function startProtection() {
    window.location.href = "detection.html";
}


let stream;

async function startCamera() {

    const video = document.getElementById("camera");

    if (!video) return;

    try {

        stream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false
        });

        video.srcObject = stream;

    } catch (error) {

        console.error("Camera access error:", error);

        alert("Unable to access camera. Please allow camera permission.");

    }

}


function stopProtection() {

    if (stream) {

        stream.getTracks().forEach(track => {
            track.stop();
        });

    }

    window.location.href = "index.html";

}


startCamera();