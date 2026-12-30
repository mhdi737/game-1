const locationassign = (page) => {
  frame.style.opacity = 0;
  setTimeout(() => {
    if (page.includes('?')) {
      frame.src = page.replace('?', '.html?');
    } else {
      frame.src = page + '.html';
    }
  }, 1);
};

const changeFrame = () => {
  frame.contentWindow.locationassign = locationassign;
  frame.style.opacity = 1;
};

onload = () => locationassign('start');