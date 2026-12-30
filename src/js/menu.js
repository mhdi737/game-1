onload = () => {
  let level = 20;
  let topic = location.search.slice(1);
  for (let i = 1; i <= level; i++) {
    const btn = document.createElement('button');
    btn.innerHTML = i;
    if (i <= level) {
      btn.onclick = () => locationassign(`game?${topic}&${i}`);
    } else
      btn.className = 'locked';

    menu.appendChild(btn);
    if (i % 4 === 0)
      menu.appendChild(document.createElement('br'));
  }
}
