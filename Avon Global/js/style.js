const slides = [
  {
    icon: "logo1.png",
    title: "Custodian",
    desc: "An easy to use portal for Documents digitization, Scanning, Indexing and retrieval with additional physical storage opportunities."
  },
  {
    icon: "PURCHEZ.svg",
    title: "Digital Vault",
    desc: "Secure document storage with quick access and advanced search capabilities."
  },
  {
    icon: "logo3.png",
    title: "Smart Archive",
    desc: "Organize and manage records efficiently with intelligent indexing."
  }
];

let index = 0;

function updateSlide() {
  document.getElementById("icon").src = slides[index].icon;
  document.getElementById("title").innerText = slides[index].title;
  document.getElementById("desc").innerText = slides[index].desc;
}

function nextSlide() {
  index = (index + 1) % slides.length;
  updateSlide();
}

function prevSlide() {
  index = (index - 1 + slides.length) % slides.length;
  updateSlide();
}

