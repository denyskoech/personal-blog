const form = document.querySelector('form');
const input = document.querySelector('#query');
const results = document.querySelector('#results');
const notes = Array.from(document.querySelectorAll('article'));

function filterNotes() {
  const term = input.value.trim().toLowerCase();
  let count = 0;
  for (const note of notes) {
    note.hidden = !note.textContent.toLowerCase().includes(term);
    if (!note.hidden) count += 1;
  }
  results.textContent = count
    ? `${count} of ${notes.length} notes`
    : 'No notes match. Try another word or clear your search.';
}

form.hidden = false;
form.addEventListener('input', filterNotes);
form.addEventListener('submit', event => event.preventDefault());
form.addEventListener('reset', () => {
  requestAnimationFrame(filterNotes);
  input.focus();
});
filterNotes();
