$(document).ready(function () {
  $('#queryForm').on('submit', function (e) {
    e.preventDefault()

    const name = $('#qName').val().trim()
    const email = $('#qEmail').val().trim()
    const message = $('#qMessage').val().trim()

    if (name === '' || email === '' || message === '') {
      showStatus('Please fill in all fields.', 'danger')
      return
    }

    // Simple email format validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(email)) {
      showStatus('Please enter a valid email address.', 'danger')
      return
    }

    // Store query locally (simulation)
    const queries = JSON.parse(localStorage.getItem('belleville_queries')) || []
    queries.push({ name, email, message, date: new Date().toLocaleString() })
    localStorage.setItem('belleville_queries', JSON.stringify(queries))

    // Reset form
    this.reset()

    showStatus('Your query has been submitted successfully!', 'success')

    // Optional: scroll to status
    $('html, body').animate(
      { scrollTop: $('#queryStatus').offset().top - 20 },
      300
    )
  })

  function showStatus(msg, type) {
    $('#queryStatus')
      .removeClass()
      .addClass(`alert alert-${type}`)
      .text(msg)
      .fadeIn()
      .delay(3000)
      .fadeOut()
  }
})
