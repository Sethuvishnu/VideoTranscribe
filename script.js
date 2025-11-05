
// import { account } from "./appwrite.js";
// import { OAuthProvider } from "appwrite";
// const loginBtn = document.getElementById("google-drive-btn");


// const loginSIWG = async () => {
//     account.createOAuth2Session(
//         OAuthProvider.Google,
//         "http://localhost:5157",
//         "http://localhost:/5157/fail"
//     );
// };

// const init = async () => {
//     try {
//         const user = await account.get();
//         app.innerHTML = `<h3>Hi ${user.name || user.email} 👋</h3>`;
//     } catch (error) {
//         console.error(error);
//     }
// };

// init();

// loginBtn.addEventListener("click", loginSIWG);

document.querySelector("form").addEventListener("submit", async (e) => {
  e.preventDefault();
 
    const fileInput = document.querySelector("#videoInput");

  const file = fileInput.files[0];
  if (!file) {
    alert("Please select a video file first!");
    return;
  }
  
  const formData = new FormData();
  formData.append("video", file);

  const response = await fetch("http://localhost:5000/upload", {
    method: "POST",
    body: formData,
  });

  const data = await response.json();
  console.log(data);
  alert(data.message);
});
