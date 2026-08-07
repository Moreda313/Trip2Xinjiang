const chapters = [
  {
    id: "sayram",
    index: "01 / 05",
    name: "赛里木湖",
    subtitle: "风从湖上来",
    note: "蓝色在这里有了很多种名字。湖水、远山、云影和傍晚的碎光，把一天拉得很长。",
    meta: ["Sayram Lake", "30 frames"],
    photos: [
      ["sl-02.jpg", "一朵云", "wide"], ["sl-03.jpg", "湖边访客", ""],
      ["sl-04.jpg", "路向湖心", "tall"], ["sl-05.jpg", "金色湖岸", "wide tall"],
      ["sl-06.jpg", "暮色", "wide"], ["sl-07.jpg", "水边微光", ""],
      ["sl-08.jpg", "蓝色远山", ""], ["sl-09.jpg", "风吹草低", "wide"]
    ]
  },
  {
    id: "guozigou",
    index: "02 / 05",
    name: "果子沟",
    subtitle: "进入群山",
    note: "山脊像层层展开的褶皱。雪线、云杉和阳光，在峡谷里划出明暗的边界。",
    meta: ["Guozigou Valley", "8 frames"],
    photos: [
      ["gg-01.jpg", "山的褶皱", "wide"], ["gg-02.jpg", "一株蒲公英", ""],
      ["gg-03.jpg", "桥入群山", ""], ["gg-04.jpg", "峡谷之间", "wide"]
    ]
  },
  {
    id: "yizhao",
    index: "03 / 05",
    name: "伊昭公路",
    subtitle: "路在云端",
    note: "海拔升高，天气也变得更近。车窗外的岩石、草坡和羊群，一帧一帧向后退去。",
    meta: ["Yizhao Highway", "38 frames"],
    photos: [
      ["yz-01.jpg", "公路的封面", "wide"], ["yz-02.jpg", "一匹马", ""],
      ["yz-04.jpg", "云在山腰", "tall"], ["yz-03.jpg", "山间牧场", "wide tall"],
      ["yz-05.jpg", "羊群与光", "wide"], ["yz-06.jpg", "云下山口", ""],
      ["yz-07.jpg", "暮色马群", ""], ["yz-08.jpg", "绿色峡谷", "wide"],
      ["yz-09.jpg", "峡谷向远方", "wide"], ["yz-10.jpg", "群山长卷", ""],
      ["yz-11.jpg", "坡上的骑手", ""], ["yz-12.jpg", "草坡的光", "wide"]
    ]
  },
  {
    id: "xiata",
    index: "04 / 05",
    name: "夏塔",
    subtitle: "紫色盛夏",
    note: "森林从雪山脚下一直铺到眼前。雨云散开时，花田突然亮起来，盛夏有了颜色。",
    meta: ["Xiata · Lavender", "23 frames"],
    photos: [
      ["xt-01.jpg", "雪山与森林", "wide tall"], ["xt-02.jpg", "森林向上", "tall"],
      ["xt-03.jpg", "紫色原野", ""], ["xt-04.jpg", "花田深处", "wide"],
      ["xt-05.jpg", "落日秋千", "wide"], ["xt-06.jpg", "一束天光", ""],
      ["xt-07.jpg", "群山层叠", ""], ["xt-08.jpg", "日落以前", "wide"]
    ]
  },
  {
    id: "nalati",
    index: "05 / 05",
    name: "那拉提",
    subtitle: "溪流入林",
    note: "最后一站，水声替代了风声。草原深处的溪流穿过云杉，旅程也在这片绿色里慢下来。",
    meta: ["Nalati Grassland", "26 frames"],
    photos: [
      ["nt-01.jpg", "溪谷与云杉", "wide tall"], ["nt-02.jpg", "溪边骑手", "tall"],
      ["nt-04.jpg", "树下歇马", ""], ["nt-03.jpg", "一匹远马", "wide"],
      ["nt-05.jpg", "云低牧场", "wide"], ["nt-06.jpg", "林间水声", ""],
      ["nt-07.jpg", "溪流入林", "tall"], ["nt-08.jpg", "向远方去", "wide tall"]
    ]
  }
];

const journey = document.querySelector("#journey");
const allPhotos = [];

chapters.forEach((chapter) => {
  const section = document.createElement("article");
  section.className = "chapter";
  section.id = chapter.id;
  section.innerHTML = `
    <header class="chapter-head reveal">
      <div>
        <p class="chapter-index">${chapter.index}</p>
        <h2>${chapter.name}</h2>
      </div>
      <div class="chapter-notes">
        <p>${chapter.note}</p>
        <div class="chapter-meta"><span>${chapter.meta[0]}</span><span>${chapter.meta[1]}</span></div>
      </div>
    </header>
    <div class="photo-grid" aria-label="${chapter.name}照片"></div>`;

  const grid = section.querySelector(".photo-grid");
  chapter.photos.forEach(([file, title, size], photoIndex) => {
    const globalIndex = allPhotos.length;
    const src = `assets/photos/${file}`;
    allPhotos.push({ src, title, place: chapter.name });
    const figure = document.createElement("figure");
    figure.className = `photo-card reveal ${size}`.trim();
    figure.tabIndex = 0;
    figure.role = "button";
    figure.setAttribute("aria-label", `查看大图：${chapter.name}，${title}`);
    figure.dataset.photoIndex = globalIndex;
    figure.innerHTML = `
      <img src="${src}" alt="${chapter.name}：${title}" loading="lazy" decoding="async" />
      <figcaption><span>${String(photoIndex + 1).padStart(2, "0")}</span><span>${title}</span></figcaption>`;
    grid.appendChild(figure);
  });
  journey.appendChild(section);
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { rootMargin: "0px 0px -8%", threshold: 0.08 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("figure img");
const lightboxTitle = lightbox.querySelector("figcaption span");
const lightboxPlace = lightbox.querySelector("figcaption small");
let currentPhoto = 0;

function showPhoto(index) {
  currentPhoto = (index + allPhotos.length) % allPhotos.length;
  const photo = allPhotos[currentPhoto];
  lightboxImage.src = photo.src;
  lightboxImage.alt = `${photo.place}：${photo.title}`;
  lightboxTitle.textContent = photo.title;
  lightboxPlace.textContent = `${photo.place} · ${currentPhoto + 1} / ${allPhotos.length}`;
}

function openLightbox(index) {
  showPhoto(index);
  lightbox.showModal();
  document.body.style.overflow = "hidden";
}

document.querySelectorAll(".photo-card").forEach((card) => {
  card.addEventListener("click", () => openLightbox(Number(card.dataset.photoIndex)));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox(Number(card.dataset.photoIndex));
    }
  });
});

lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showPhoto(currentPhoto - 1));
lightbox.querySelector(".lightbox-next").addEventListener("click", () => showPhoto(currentPhoto + 1));
lightbox.addEventListener("click", (event) => { if (event.target === lightbox) lightbox.close(); });
lightbox.addEventListener("close", () => { document.body.style.overflow = ""; });
document.addEventListener("keydown", (event) => {
  if (!lightbox.open) return;
  if (event.key === "ArrowLeft") showPhoto(currentPhoto - 1);
  if (event.key === "ArrowRight") showPhoto(currentPhoto + 1);
});

const soundToggle = document.querySelector(".sound-toggle");
let audioContext;
let noiseSource;
soundToggle.addEventListener("click", () => {
  const isPlaying = soundToggle.getAttribute("aria-pressed") === "true";
  if (isPlaying) {
    noiseSource?.stop();
    noiseSource = null;
    soundToggle.setAttribute("aria-pressed", "false");
    soundToggle.querySelector(".sound-label").textContent = "静音";
    return;
  }
  audioContext ||= new AudioContext();
  const seconds = 3;
  const buffer = audioContext.createBuffer(1, audioContext.sampleRate * seconds, audioContext.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i += 1) {
    const white = Math.random() * 2 - 1;
    last = last * 0.985 + white * 0.015;
    data[i] = last * 0.28;
  }
  const source = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  const gain = audioContext.createGain();
  source.buffer = buffer;
  source.loop = true;
  filter.type = "lowpass";
  filter.frequency.value = 700;
  gain.gain.value = 0.16;
  source.connect(filter).connect(gain).connect(audioContext.destination);
  source.start();
  noiseSource = source;
  soundToggle.setAttribute("aria-pressed", "true");
  soundToggle.querySelector(".sound-label").textContent = "风声";
});
