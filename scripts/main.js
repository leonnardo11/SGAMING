if (sessionStorage.getItem("token") == null) {
  Swal.fire({
    title: "Error!",
    text: "Você precisa estar logado para acessar esta página.",
    icon: "error",
    confirmButtonText: "Ok",
  }).then(function () {
    window.location = "/index.html";
  });
}

const userLogadoRaw = sessionStorage.getItem("userLogado");
let userLogado = null;
try { userLogado = JSON.parse(userLogadoRaw); } catch (e) { userLogado = null; }
const userEl = document.getElementById("user");
if (userEl && userLogado && userLogado.name) {
  userEl.textContent = `Oi ${userLogado.name}`;
}




const ALLOWED_MIME_TYPES = [
  'image/png', 'image/jpeg', 'image/webp', 'image/gif',
  'video/mp4', 'video/webm',
  'audio/mpeg', 'audio/ogg'
];
const MAX_FILE_SIZE_MB = 10; // limite de 10MB

function escapeHtml(unsafe) {
  if (typeof unsafe !== 'string') return '';
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function postData() {
  let textbox = document.getElementById("textbox");
  let posts = JSON.parse(localStorage.getItem("posts")) || [];
  let file = document.getElementById("arquivo").files[0];
  if (!textbox || textbox.value.trim().length === 0) {
    Swal.fire({
      title: "Error!",
      text: "Você precisa digitar algo para postar.",
      icon: "error",
      confirmButtonText: "Ok",
    });
  } else if (file) {
    // valida tamanho
    const fileSizeMb = file.size / (1024 * 1024);
    if (fileSizeMb > MAX_FILE_SIZE_MB) {
      Swal.fire({
        title: "Arquivo grande",
        text: `O arquivo deve ter no máximo ${MAX_FILE_SIZE_MB}MB.`,
        icon: "error",
        confirmButtonText: "Ok",
      });
      return;
    }
    // valida tipo
    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      Swal.fire({
        title: "Tipo não suportado",
        text: "Tipos permitidos: imagens (PNG, JPG, WEBP, GIF), vídeos (MP4, WEBM) e áudios (MP3, OGG).",
        icon: "error",
        confirmButtonText: "Ok",
      });
      return;
    }
    //se o usuario tiver selecionado uma imagem para postar
    let reader = new FileReader(); //cria um leitor de arquivos
    reader.readAsDataURL(file); //le o arquivo
    reader.onload = function () {
      //quando o arquivo for lido
      let base64 = reader.result; //pega o resultado do arquivo
      let post = {
        id: posts.length + 1,
        contentText: textbox.value,
        file: base64,
        user: userLogado.name,
        date: new Date().toLocaleString(),
      };
      posts.push(post);
      localStorage.setItem("posts", JSON.stringify(posts));
      document.location.reload();
    };
  } else {
    //se o usuario nao tiver selecionado uma imagem para postar
    let post = {
      id: posts.length + 1,
      contentText: textbox.value,
      user: userLogado.name,
      date: new Date().toLocaleString(),
    };
    posts.push(post);
    localStorage.setItem("posts", JSON.stringify(posts));
    document.location.reload();
  }
}

function getPostData() {
  let posts = JSON.parse(localStorage.getItem("posts")) || [];
  let feed = document.getElementById("feed");
  posts.map((poster) => {
    if (poster.file == null) {
      feed.innerHTML += `  
      <div class="poster"> 
      <div class="header"> 
        <img src="imagens/profile.png" alt="Avatar do usuário" > 
        <div class="text"> 
          <p>${escapeHtml(poster.user)} <span>${poster.date}</span></p> 
          <p>São Paulo - SP</p>
        </div> 
      </div> 
      <div class="content"> 
        <p>${escapeHtml(poster.contentText)}</p> 
      </div> 
  </div>`;
    } else if (poster.file.startsWith("data:image/")) {
      feed.innerHTML += `  
      <div class="poster"> 
      <div class="header"> 
        <img src="imagens/profile.png" alt="Avatar do usuário" > 
        <div class="text"> 
          <p>${escapeHtml(poster.user)} <span>${poster.date}</span></p> 
          <p id="x"></p>
        </div> 
      </div> 
      <div class="content"> 
        <p>${escapeHtml(poster.contentText)}</p> 
        <img src="${poster.file}" alt="Imagem postada por ${escapeHtml(poster.user)}" >
        </div> 
  </div>`;
    } else if (
      poster.file.startsWith("data:video/")) {
      feed.innerHTML += `  
      <div class="poster"> 
      <div class="header"> 
        <img src="imagens/profile.png" alt="Avatar do usuário" > 
        <div class="text"> 
          <p>${escapeHtml(poster.user)} <span>${poster.date}</span></p> 
          <p id="position">São Paulo - SP</p>
        </div> 
      </div> 
      <div class="content"> 
        <p>${escapeHtml(poster.contentText)}</p> 
        <video controls src="${poster.file}"></video>
        </div>
  </div>`;
    } else if (
      poster.file.startsWith("data:audio/")) {
      feed.innerHTML += `  
      <div class="poster"> 
      <div class="header"> 
        <img src="imagens/profile.png" alt="Avatar do usuário" > 
        <div class="text"> 
          <p>${escapeHtml(poster.user)} <span>${poster.date}</span></p> 
          <p>São Paulo - SP</p>
        </div> 
      </div> 
      <div class="content"> 
        <p>${escapeHtml(poster.contentText)}</p> 
        <audio controls src="${poster.file}"></audio>
        </div>
  </div>`;
    } else {
      // fallback: oferece download do anexo se o tipo for desconhecido
      feed.innerHTML += `  
      <div class="poster"> 
      <div class="header"> 
        <img src="imagens/profile.png" alt="Avatar do usuário" > 
        <div class="text"> 
          <p>${escapeHtml(poster.user)} <span>${poster.date}</span></p> 
          <p>São Paulo - SP</p>
        </div> 
      </div> 
      <div class="content"> 
        <p>${escapeHtml(poster.contentText)}</p> 
        <a href="${poster.file}" download>Baixar anexo</a>
      </div> 
  </div>`;
    }
  });
}



var modal = document.getElementById("myModal");
var btn = document.getElementById("myBtn");
var span = document.getElementsByClassName("close")[0];

btn.onclick = function() {
  modal.style.display = "block";
}

span.onclick = function() {
  modal.style.display = "none";
}
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}


const gCanvas = document.querySelector('#drawing-board');
const toolbar = document.getElementById('toolbar');
const gCtx = gCanvas ? gCanvas.getContext('2d') : null;


if (toolbar && gCanvas && gCtx) {
  toolbar.addEventListener('click', e => {
    if (e.target.id === 'clear') {
      gCtx.clearRect(0, 0, gCanvas.width, gCanvas.height);
    }
  });
}


function onMouseDown(e) {
    e.preventDefault();
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
}

function onMouseMove(e) {
    e.preventDefault();
    if (gCtx) {
      gCtx.fillRect(e.offsetX - 4, e.offsetY - 4, 8, 8);
    }
}

function onMouseUp(e) {
    e.preventDefault();
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('mouseup', onMouseUp);

}

function onSave() {
    if (!gCanvas) return;
    gCanvas.toBlob((blob) => {
        const timestamp = Date.now().toString();
        const a = document.createElement('a');
        document.body.append(a);
        a.download = `export-${timestamp}.png`;
        a.href = URL.createObjectURL(blob);
        a.click();
        a.remove();
        toolbar.style.display = 'none';
    });
}


if (gCanvas) {
  gCanvas.addEventListener('mousedown', onMouseDown);
}
const saveBtn = document.querySelector('#save');
if (saveBtn) {
  saveBtn.addEventListener('click', onSave);
}


const textboxEl = document.getElementById("textbox");
if (textboxEl) {
  textboxEl.addEventListener("keydown", autosize);
}
function autosize() {
  //autosize para o textbox
  var el = this;
  setTimeout(function () {
    el.style.cssText = "height:100; padding:0";
    el.style.cssText = "height:" + el.scrollHeight + "px";
  }, 0);
}

document.addEventListener("readystatechange", () => {
  if (document.readyState == "complete") {
    getPostData();
  }
});




function logout() {
  sessionStorage.removeItem("token");
  sessionStorage.removeItem("userLogado");
  window.location.href = "/index.html";
}
