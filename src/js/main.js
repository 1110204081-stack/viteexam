// Import our custom CSS
import '../scss/styles.scss'

// Import all of Bootstrap's JS
import * as bootstrap from 'bootstrap'

const contactForm = document.querySelector('#contactForm')
const formFeedback = document.querySelector('#formFeedback')

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault()

  if (!contactForm.reportValidity()) return

  formFeedback.textContent = '表單格式正確。此展示頁尚未連接收件服務，請直接寄信至 hello@futureinsync.tw。'
})