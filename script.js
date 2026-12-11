const pages = [...document.querySelectorAll('.page')];
const app = document.querySelector('.app');
const backgroundMusic = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
function updateMusicButton() {
  const isPlaying = !backgroundMusic.paused && !backgroundMusic.ended;
  musicToggle.textContent = isPlaying ? '♫ Pause music' : '♫ Play music';
  musicToggle.setAttribute('aria-label', isPlaying ? 'Pause background music' : 'Play background music');
  musicToggle.hidden = false;
}
backgroundMusic.addEventListener('play', updateMusicButton);
backgroundMusic.addEventListener('pause', updateMusicButton);
backgroundMusic.addEventListener('error', () => {
  musicToggle.textContent = 'Music unavailable';
  musicToggle.setAttribute('aria-label', 'Background music unavailable');
  musicToggle.disabled = true;
  musicToggle.hidden = false;
});
musicToggle.addEventListener('click', () => {
  if (backgroundMusic.paused) {
    backgroundMusic.play().catch(() => updateMusicButton());
  } else {
    backgroundMusic.pause();
  }
});
backgroundMusic.play().catch(() => updateMusicButton());

function showPage(id) {
  pages.forEach(page => page.classList.toggle('active', page.id === id));
  app.classList.toggle('petals-active', id === 'letterPage');
}
const heartWrap = document.getElementById('heartWrap');
const introMessage = document.getElementById('introMessage');
const introContinue = document.getElementById('introContinue');

// Ten-second intro: the heart pulses progressively faster, then bursts.
const introStart = Date.now();
const introTimer = setInterval(() => {
  const elapsed = (Date.now() - introStart) / 1000;
  if (elapsed >= 6.5) heartWrap.classList.add('fast');
  if (elapsed >= 9.2) {
    clearInterval(introTimer);
    heartWrap.classList.add('burst');
    setTimeout(() => {
      introMessage.classList.add('show');
      app.classList.add('petals-active');
      introContinue.classList.remove('hidden');
    }, 980);
  }
}, 100);

introContinue.addEventListener('click', () => showPage('question'));

const yesButton = document.getElementById('yesButton');
const noButton = document.getElementById('noButton');
const yehey = document.getElementById('yehey');
const questionContinue = document.getElementById('questionContinue');
let noClicks = 0;
yesButton.addEventListener('click', () => {
  yesButton.closest('.question-card').classList.add('answered');
  yehey.classList.remove('hidden');
  questionContinue.classList.remove('hidden');
  yesButton.disabled = true;
  noButton.disabled = true;
  yesButton.style.filter = 'brightness(1.15)';
});
noButton.addEventListener('click', () => {
  if (noClicks >= 5) return;
  noClicks++;
  const scale = Math.max(0, 1 - noClicks * .2);
  noButton.style.transform = `scale(${scale})`;
  noButton.style.opacity = String(1 - noClicks * .18);
  if (noClicks >= 5) {
    noButton.style.display = 'none';
  }
});
questionContinue.addEventListener('click', () => showPage('letterPage'));

const envelope = document.getElementById('envelope');
const paper = document.getElementById('paper');
const tapHint = document.getElementById('tapHint');
const letterText = document.getElementById('letterText');
const signature = document.getElementById('signature');

const letter = `Hello myloveee, Happy 5th monthsarry to us darling ko🥰🥰🥰

Unang una po sa lahat gusto ko lamang sabihin na sobrang mahal na mahal na mahal po kita palagi, darling mahirap man po naging situation natin before itong 5th natin madami man po nagdaan at grabe man po yung sakit na naramdaman kopo still mahal na mahal padin po kita, ayaw kopo iwan ka annd never po kitang iiwan darling ko, always mopo tatandaan na kahit may argument tayo minsan ikaw at ikaw lamang po mamahalin ko, no worry kung ano man po yung nag daan trust me po never ako mag ccheat sayo, handa ko iparamdam sayo palagi na ikaw at ikaw lamang po yung palagi kong ginugusto, always i loveeeeeee youuu palangga...

I'm sorryy about sa mga argument na ako yung dahilan darling hindi kopo ginusto ang lahat, darling sorrryy kung hindi ako perfect partner for you, sorryy kung madami ako pagkukulang, ik na sa tingin ng naka paligid sayo mas support sila sayo with your past, mahirap at masakit para sakin yun dahil kahit alam ko ang lahat nanatili po akong tahimik tungkol sa sakit na nararamdaman kopo, darling wala po ako magagawa kung kaya nila akonh i disrespect even kapatid mopo, isa pa ayoko mag away kayong dalawa at ayoko din po mag let go ka ng mga friend mo dahil sakin, opo andun na sa masakit na part na alam nila at sila mismo nag plano, naging aware kapo but still nag stayy ako kahit sobrang sakit po nun para sakin, nasa present napo tayo, present ng ako at ikaw pero na involve papo yung past sa side mopo, never po ako nag bring up darling kahit mag back read kapo dahil ayoko i angat kung ano yung nakaraan mopo, nag talk na ako about dun pero hindi po yun bring up kundi yung kinekeep kopo na sakit, yung truth na nalalaman kopo, yung ginawa nila, i think hindi ako enough for you dahil kaya nilang gawin yun, malinis pagkaka plano nila but as a programmer aware ako sa lahat, darling I'm sorrryyy po sa lahat ha, andami kopi pagkakamali at pagkukulang, sorryy dahil hindi po ako nagiging enough, sorryy kung tingin ng surroundings mopo sayo mas better ka w your ex, I'm sorrryyy mywifeee

Darling ko no worryy po dahil never po kitang iiwan okayy, never po ako mapapagod na mahalin kapo even may na involve talaga satin this present, never po kitang lolokohin kahit ganyan nasa surroundings mopo, kahit nng ttolerate sila then go lang po if sakanila kapo papanig, I'm just your boyfriend po darling mahalaga po sila sayo kaya ayos lamang po, matagal mo napo silang kilala but i respect that kung ganyan po sila ka walang respeto sakin at sa relationship natin, nasaktan ako and sobrang sakit po nun but still never kitang iiwan, never po kitang lolokohin darling ko...
Darling pasensya kung may time na hindi po ako nakakasabay sayo matulog ha, ik aware kana po kung ano dahilan, yes always ko sinisisi sarili ko sa nangyari kasi feel ko andami ko pagkukulang, halos gabi gabi ko tinatanong sarili ko kung anong mali sakin, ano ba dapat ko pa ibigay at kung worth it ba ako mahalin, kung sa tingin ba nila worth it ako i respeto, but still i choose to stayy loyal to you kahit ganiyan po yung mga nangyayari darling ko... I'm so sorrryyy for everything myloveee

Happy 5th monthsarry again to us myloveee, forever i loveeeeee youuuu aking langga🫶🏻`;

let opened = false;
let typingTimer;
function openLetter() {
  if (opened) return;
  opened = true;
  envelope.classList.add('open');
  tapHint.textContent = '';
  setTimeout(() => {
    envelope.style.display = 'none';
    paper.classList.remove('hidden');
    let index = 0;
    const speed = 19;
    function typeNext() {
      if (index < letter.length) {
        letterText.textContent += letter[index++];
        if (index % 3 === 0) {
          const rect = paper.getBoundingClientRect();
          if (rect.bottom > window.innerHeight - 24) {
            window.scrollBy({ top: Math.min(150, rect.bottom - window.innerHeight + 60), behavior: 'smooth' });
          }
        }
        typingTimer = setTimeout(typeNext, speed);
      } else {
        signature.classList.remove('hidden');
      }
    }
    typeNext();
  }, 650);
}
envelope.addEventListener('click', openLetter);
envelope.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    openLetter();
  }
});
