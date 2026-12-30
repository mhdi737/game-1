const resetProg = () => {
  const x = new XMLHttpRequest();
  x.open('DELETE', 'admin/user');
  x.onload = () => alert('تم إعادة اللعبة');
  x.send();
}

const deletePlayer = () => {
  document.cookie = 'user=;max-age=1';
  alert('تم حئف اللاعب');
  locationassign('start');
}