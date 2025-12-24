$(document).ready(function () {
  // ---------- Visitor Counter ----------
  let visits = localStorage.getItem('belleville_visits')
  visits = visits ? parseInt(visits) + 1 : 1
  localStorage.setItem('belleville_visits', visits)
  $('#visitorCount').text(visits)

  // ---------- SPA Navigation ----------
  $('.nav-link').on('click', function (e) {
    e.preventDefault()

    const targetSection = $(this).data('target')
    if (!targetSection) return

    // Fade out all visible sections
    $('.section:visible').fadeOut(200, function () {
      $(this).addClass('d-none')
    })

    // Fade in selected section after fade out
    setTimeout(function () {
      $('#' + targetSection)
        .removeClass('d-none')
        .hide()
        .fadeIn(300)
    }, 220)
     
    // Active menu styling
    $('.nav-link').removeClass('active')
    $(this).addClass('active')
  })

  // ---------- Scroll Reveal ----------
  function revealOnScroll() {
    $('.section').each(function () {
      const windowHeight = window.innerHeight
      const elementTop = this.getBoundingClientRect().top
      const revealPoint = 100

      if (elementTop < windowHeight - revealPoint) {
        $(this).addClass('reveal active')
      }
    })
  }

  $(window).on('scroll', revealOnScroll)
  revealOnScroll()
})
