let resumeBtn = document.getElementById("resumebtn");
let githubBtn = document.getElementById("githubtn");

resumeBtn.addEventListener("click",() => {
    window.open("MyResume.pdf","_blank");
});

githubBtn.addEventListener("click",() => {
    window.open("https://github.com/KhushiSinghh04","_blank");
});