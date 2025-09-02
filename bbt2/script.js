let isBlue = true;

function switchStyle() {
  const link = document.getElementById('theme-style');
  console.log('Switching style, isBlue:', isBlue);
  if (isBlue) {
    link.href = 'enzo-cys2.css';
  } else {
    link.href = 'enzo-cys.css';
  }
  isBlue = !isBlue;
}