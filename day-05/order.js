const items = document.querySelectorAll('.item');
const summary = document.getElementById('summary');
const totalEl = document.getElementById('total');

function render() {
  let total = 0;
  let html = '';
  items.forEach((item) => {
    const count = Number(item.querySelector('.count').textContent);
    const price = Number(item.dataset.price);
    item.querySelector('.count').textContent = count;
    if (count > 0) {
      html += '<div>' + count + ' x ' + item.querySelector('.name').textContent + '</div>';
      total += count * price;
    }
  });
  summary.innerHTML = html;
  totalEl.textContent = total.toFixed(2);
}

document.querySelectorAll('.btn-q').forEach((btn) => {
  btn.addEventListener('click', () => {
    const count = btn.parentElement.querySelector('.count');
    const next = Number(count.textContent) + Number(btn.dataset.delta);
    count.textContent = Math.max(0, next);
    render();
  });
});

document.getElementById('send').addEventListener('click', () => {
  document.getElementById('done').textContent = 'Order sent';
});
