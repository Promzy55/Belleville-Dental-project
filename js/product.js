$(document).ready(function () {
  fetch('data/products.json')
    .then((response) => response.json())
    .then((products) => loadProducts(products))
    .catch((error) => console.error('Error loading products:', error))

  function renderStars(rating) {
    let stars = ''
    for (let i = 1; i <= 5; i++) {
      stars += `<span class="star ${i <= rating ? 'active' : ''}">★</span>`
    }
    return stars
  }

  function loadProducts(products) {
    let html = ''

    products.forEach((product) => {
      html += `
        <div class="col-md-4 mb-4">
          <div class="card h-100 shadow-sm position-relative">
            
            <span class="badge bg-success position-absolute top-0 start-0 m-2">
              ${product.category}
            </span>

            <img src="${product.image}" class="card-img-top" alt="${
        product.name
      }">

            <div class="card-body">
              <h5 class="card-title">${product.name}</h5>
              <p class="card-text">${product.description}</p>

              <div class="mb-2">
                ${renderStars(product.rating)}
              </div>

              <h6 class="text-primary fw-bold">
                ₦${product.price.toLocaleString()}
              </h6>

              <button class="btn btn-outline-primary w-100 mt-2">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      `
    })

    $('#productList').html(html)
  }
})
