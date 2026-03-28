const scene = document.getElementById('scene');
const orbs = document.querySelectorAll('.orb');

scene.addEventListener('mousemove', (e) => {
  const x = e.clientX;
  const y = e.clientY;

  orbs.forEach((orb, i) => {
    const depth = 0.02 * (i + 1);
    orb.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
  });
});
