$(document).ready(function () {
  fetch('data/gallery.json')
    .then((response) => response.json())
    .then((items) => loadGallery(items))
    .catch((error) => console.error('Error loading gallery:', error))

  function loadGallery(items) {
    let html = ''

    items.forEach((item) => {
    html += `
  <div class="col-md-4 mb-4">
    <div class="gallery-card">
      <img src="${item.file}" alt="${item.title}">
      <div class="gallery-overlay">
        <h6>${item.title}</h6>
      </div>
    </div>
  </div>
`

    })

    $('#galleryGrid').html(html)
  }
})
