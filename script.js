// Dummy data for users & posts
const users = ["Alice", "Bob", "Charlie", "Daisy", "Ethan", "Fiona"];
const sampleCaptions = [
  "What a beautiful day! 🌞",
  "Chilling with friends 🍕",
  "Life is better with coffee ☕",
  "Nature heals 🌿",
  "Coding vibes 👨‍💻",
  "Travel time ✈️"
];

// Load Stories
function loadStories() {
  const storiesContainer = document.getElementById("stories");
  storiesContainer.innerHTML = "";

  users.forEach(user => {
    const story = document.createElement("div");
    story.className = "story";
    story.textContent = user;
    storiesContainer.appendChild(story);
  });
}

// Load Feed with random posts
function loadFeed() {
  const feed = document.getElementById("feed");
  feed.innerHTML = "";

  for (let i = 0; i < 6; i++) {
    const user = users[i % users.length];
    const caption = sampleCaptions[i % sampleCaptions.length];
    const imgUrl = `https://source.unsplash.com/400x300/?random&sig=${Math.random()}`;

    const post = document.createElement("div");
    post.className = "post";
    post.innerHTML = `
      <div class="post-header"><strong>${user}</strong></div>
      <img src="${imgUrl}" alt="Post image">
      <div class="post-actions">
        <button onclick="likePost(this)">❤️</button>
        <button onclick="openLightbox('${imgUrl}')">🔍</button>
      </div>
      <p class="post-caption">${caption}</p>
    `;
    feed.appendChild(post);
  }
}

// Dark Mode
function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

// Create Post Modal
function openCreateModal() {
  document.getElementById("createModal").style.display = "flex";
}
function closeCreateModal() {
  document.getElementById("createModal").style.display = "none";
}
function createPost() {
  const caption = document.getElementById("postCaption").value;
  if (!caption) return alert("Write something!");

  const feed = document.getElementById("feed");
  const imgUrl = `https://source.unsplash.com/400x300/?random&sig=${Math.random()}`;

  const post = document.createElement("div");
  post.className = "post";
  post.innerHTML = `
    <div class="post-header"><strong>You</strong></div>
    <img src="${imgUrl}" alt="New Post">
    <div class="post-actions">
      <button onclick="likePost(this)">❤️</button>
      <button onclick="openLightbox('${imgUrl}')">🔍</button>
    </div>
    <p class="post-caption">${caption}</p>
  `;
  feed.prepend(post);

  closeCreateModal();
  document.getElementById("postCaption").value = "";
}

// Like Button
function likePost(btn) {
  btn.textContent = btn.textContent === "❤️" ? "💔" : "❤️";
}

// Lightbox
function openLightbox(src) {
  document.getElementById("lightbox").style.display = "flex";
  document.getElementById("lightbox-img").src = src;
}
function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

// Init on page load
window.onload = () => {
  loadStories();
  loadFeed();
};
