const heroes = [
  {
    name: "Layla",
    role: "Marksman",
    difficulty: "Easy",
    img: "laylaa.jpg"
  },
  {
    name: "Zilong",
    role: "Fighter",
    difficulty: "Medium",
    img: "zilong.jpg"
  },
  {
    name: "Fanny",
    role: "Assassin",
    difficulty: "Hard",
    img: "fanny.jpg"
  },
  {
    name: "Eudora",
    role: "Mage",
    difficulty: "Easy",
    img: "eudora.jpg"
  },
  {
    name: "Tigreal",
    role: "Tank",
    difficulty: "Medium",
    img: "tigreal.jpg"
  },
  {
    name: "Rafaela",
    role: "Support",
    difficulty: "Easy",
    img: "rafaela.webp"
  },
  {
    name: "miya",
    role: "Marksman",
    difficulty: "Easy",
    img: "miya.webp"
  },
  {
    name: "Saber",
    role: "Assassin",
    difficulty: "Medium",
    img: "saber.jpg"
  },
  {
    name: "Irithel",
    role: "Fighter",
    difficulty: "Medium",
    img: "irithel.jpg"
  },
  {
    name: "Nana",
    role: "Support",
    difficulty: "Easy",
    img: "nana.jpg"
  }
];

// Fungsi untuk render hero sesuai filter dan pencarian
function renderHeroes() {
  const list = document.getElementById('hero-list');
  const searchText = document.getElementById('search').value.toLowerCase();
  const selectedRole = document.getElementById('roleFilter').value;

  list.innerHTML = '';

  const filtered = heroes.filter(hero => {
    const matchesName = hero.name.toLowerCase().includes(searchText);
    const matchesRole = selectedRole ? hero.role === selectedRole : true;
    return matchesName && matchesRole;
  });

  if (filtered.length === 0) {
    list.innerHTML = '<li>Tidak ada hero yang sesuai.</li>';
    return;
  }

  filtered.forEach(hero => {
    const li = document.createElement('li');

    const img = document.createElement('img');
    img.src = hero.img;
    img.alt = hero.name;

    const info = document.createElement('div');
    info.className = 'hero-info';

    const name = document.createElement('div');
    name.className = 'hero-name';
    name.textContent = hero.name;

    const role = document.createElement('div');
    role.className = 'hero-role';
    role.textContent = `Role: ${hero.role}`;

    const diff = document.createElement('div');
    diff.className = 'hero-difficulty';
    diff.textContent = `Difficulty: ${hero.difficulty}`;

    info.appendChild(name);
    info.appendChild(role);
    info.appendChild(diff);

    li.appendChild(img);
    li.appendChild(info);

    list.appendChild(li);
  });
}

// Event listeners untuk input dan filter
document.getElementById('search').addEventListener('input', renderHeroes);
document.getElementById('roleFilter').addEventListener('change', renderHeroes);

// Render awal
window.onload = renderHeroes;
