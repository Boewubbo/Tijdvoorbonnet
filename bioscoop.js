'use strict';
const allScenes = new URLSearchParams(location.search).get('versie') === 'alle';
const file = allScenes ? 'Bobs-weerfilms.mp4' : 'Bob-en-de-vliegende-bonnet.mp4';
const video = document.getElementById('cinema-player');
const statusLine = document.getElementById('film-status');
if (allScenes) {
  const title = 'Bob in alle twaalf weerscènes';
  document.title = title;
  document.getElementById('film-title').textContent = title;
  document.querySelector('.save-film').href = file;
  document.getElementById('short-film').removeAttribute('aria-current');
  document.getElementById('full-film').setAttribute('aria-current', 'page');
}

async function prepareMovie() {
  // The static host sends full MP4s even for byte-range requests. Giving the
  // player a local Blob lets native controls seek to any frame on mobile.
  video.controls = false;
  statusLine.textContent = 'Film wordt geladen…';
  let objectUrl;
  function useFile() {
    video.src = file;
    video.controls = true;
    statusLine.textContent = '';
  }
  try {
    const response = await fetch(file);
    if (!response.ok) throw Error('Film onbereikbaar');
    objectUrl = URL.createObjectURL(await response.blob());
    video.addEventListener('error', () => {
      URL.revokeObjectURL(objectUrl);
      useFile();
    }, {once:true});
    video.src = objectUrl;
    video.controls = true;
    statusLine.textContent = '';
  } catch {
    useFile();
  }
}
prepareMovie();
