$(document).ready(function () {
  fetch('data/research.json')
    .then((response) => response.json())
    .then((items) => loadResearch(items))
    .catch((error) => console.error('Error loading research:', error))

  function loadResearch(items) {
    let html = ''

    items.forEach((item) => {
      html += `
        <div class="col-md-6 mb-4">
          <div class="card h-100 shadow-sm border-0">
            <div class="card-body">
              
              <span class="badge bg-info text-dark mb-2">Research</span>

              <h5 class="card-title mt-2">${item.title}</h5>
              <p class="card-text">${item.description}</p>

              <div class="mt-3">
                ${
                  item.pdf
                    ? `<a href="${item.pdf}" target="_blank" class="btn btn-sm btn-outline-primary me-2">
                        📄 View Document
                      </a>`
                    : ''
                }

                ${
                  item.video
                    ? `<a href="${item.video}" target="_blank" class="btn btn-sm btn-outline-success">
                        ▶ Watch Video
                      </a>`
                    : ''
                }
              </div>

            </div>
          </div>
        </div>
      `
    })

    $('#research').empty().append(`<div class="row">${html}</div>`)
  }
})
