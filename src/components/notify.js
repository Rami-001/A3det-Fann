// Shows a short pop-up message at the bottom of the screen ("Added to cart", "Thanks!").
let timer;

export function notify(text) {
  let box = document.getElementById('notice');
  if (!box) {
    box = document.createElement('p');
    box.id = 'notice';
    box.className = 'notice';
    box.setAttribute('role', 'status');
    document.body.append(box);
  }
  box.textContent = text;
  box.hidden = false;
  box.style.animation = 'none';
  void box.offsetWidth; // restart the pop-in animation
  box.style.animation = '';
  clearTimeout(timer);
  timer = setTimeout(() => { box.hidden = true; }, 2600);
}
