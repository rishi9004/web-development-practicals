document.querySelector('#registration').addEventListener('submit', function (event) {
  event.preventDefault();
  document.querySelector('#message').textContent = 'Registration form submitted for this demonstration.';
  this.reset();
});
