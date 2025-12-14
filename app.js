const startBtn = document.getElementById("startBtn");
const homeScreen = document.getElementById("homeScreen");
const mainScreen = document.getElementById("mainScreen");
const video = document.getElementById("camera");
const statusText = document.getElementById("status");

startBtn.addEventListener("click", startCamera);

async function startCamera() {
  homeScreen.classList.add("hidden");
  mainScreen.classList.remove("hidden");
  statusText.textContent = "กำลังขอสิทธิ์เข้าถึงกล้อง...";

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    statusText.textContent = "เบราว์เซอร์ไม่รองรับกล้อง";
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: { ideal: "environment" }
      },
      audio: false
    });

    video.srcObject = stream;
    video.classList.remove("hidden");
    statusText.textContent = "กล้องพร้อมใช้งาน";

  } catch (err) {
    console.error(err);
    statusText.textContent = "ไม่สามารถเข้าถึงกล้องได้";
  }
}

/* Optional: stop camera safely */
function stopCamera() {
  const stream = video.srcObject;
  if (!stream) return;
  stream.getTracks().forEach(track => track.stop());
}