const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 등장 효과: 화면에 들어오면 나타나고, 완전히 벗어나면 되돌려 다음에 다시 작동한다 */
const reveals = [...document.querySelectorAll('.reveal, [data-in]')];
function updateReveals() {
  const rects = reveals.map(el => el.getBoundingClientRect());
  reveals.forEach((el, i) => {
    const { top, bottom } = rects[i];
    if (bottom > 0 && top < innerHeight * 0.88) el.classList.add('in');
    /* 등장 전 위치 이동(32px) 때문에 경계에서 깜빡이지 않도록 여유를 둔다 */
    else if (bottom < -48 || top > innerHeight + 48) el.classList.remove('in');
  });
}

/* About의 S자 선: 스크롤한 만큼 위에서 아래로 그려진다 */
const line = document.querySelector('.about-line');
function drawLine() {
  const { top, height } = line.getBoundingClientRect();
  if (!height) return;
  const seen = (innerHeight - top) / height;
  line.style.setProperty('--draw', Math.min(1, Math.max(0, (seen - 0.1) / 0.8)));
}

/* 상단 메뉴: 지금 보고 있는 섹션을 표시한다 */
const navLinks = [...document.querySelectorAll('.site-nav a')];
const sections = navLinks.map(link => document.querySelector('.' + link.dataset.section));
function markCurrent() {
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  const current = atEnd
    ? sections.length - 1
    : sections.findLastIndex(section => section.getBoundingClientRect().top <= innerHeight * 0.4);
  navLinks.forEach((link, i) => {
    if (i === Math.max(0, current)) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

/* Education: 처음 보일 때 한 번만 선 → 내용 → 숫자(0~104) 순서로 재생한다 */
const education = document.querySelector('.education');
const eduNumber = document.getElementById('edu-number');
const eduDays = Number(eduNumber.textContent);
if (reduceMotion) education.classList.add('play');
else eduNumber.textContent = '0';
function playEducation() {
  if (education.classList.contains('play')) return;
  const { top, bottom } = education.querySelector('.edu-body').getBoundingClientRect();
  if (top > innerHeight * 0.75 || bottom < 0) return;
  education.classList.add('play');
  setTimeout(() => {
    const start = performance.now();
    requestAnimationFrame(function count(now) {
      const progress = Math.min(1, Math.max(0, (now - start) / 1000));
      eduNumber.textContent = Math.round(eduDays * progress);
      if (progress < 1) requestAnimationFrame(count);
    });
  }, 1200);
}

/* 스크롤하거나 화면·내용 크기가 바뀌면 위 내용을 다시 계산한다 */
function update() {
  markCurrent();
  if (reduceMotion) return;
  drawLine();
  updateReveals();
  playEducation();
}
let waiting = false;
function requestUpdate() {
  if (waiting) return;
  waiting = true;
  requestAnimationFrame(() => { waiting = false; update(); });
}
if (reduceMotion) reveals.forEach(el => el.classList.add('in'));
addEventListener('scroll', requestUpdate, { passive: true });
addEventListener('resize', requestUpdate);
new ResizeObserver(requestUpdate).observe(document.body);
update();

/* 버튼 글자를 2초 동안 바꿔 결과를 알려 준다 */
function flash(button, message) {
  button.dataset.label ??= button.textContent;
  button.textContent = message;
  clearTimeout(button.timer);
  button.timer = setTimeout(() => { button.textContent = button.dataset.label; }, 2000);
}

const copyButton = document.getElementById('copy-mail');
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('vpfjt567@naver.com');
    flash(copyButton, '복사했어요');
  } catch {
    flash(copyButton, '주소를 선택해 복사해 주세요');
  }
});

/* 이력서 PDF가 준비되면 index.html의 안내대로 링크로 바꾸면 된다 */
const resume = document.getElementById('resume');
resume?.addEventListener('click', () => flash(resume, '이력서를 준비하고 있어요'));
