
// DADOS INICIAIS DA REDE SOCIAL
let posts = [
    {
        id: 1,
        username: "Thaylan",
        userAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500",
        imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
        caption: "Um dia perfeito na praia! 🌊☀️",
        likes: 128,
        liked: false,
        comments: [
            { username: "maria_silva", text: "Que lugar lindo!" },
            { username: "carlos_dev", text: "Invejinha branca rsrs" }
        ]
    },
    {
        id: 2,
        username: "Eduardo",
        userAvatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=500",
        imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
        caption: "Codando novas ideias hoje. 💻☕",
        likes: 94,
        liked: true,
        comments: [
            { username: "João Pedro", text: "Qual linguagem?" }
        ]
    }
];

let stories = [
    { username: "Thaylan", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500" },
    { username: "Eduardo", avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=500" },
    { username: "ketlin", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500" },
    { username: "Nícolas", avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=500" }
];

let contacts = [
    { id: 1, username: "Thaylan", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500", messages: [{ sender: 'received', text: 'E aí, curtiu a foto da praia?' }] },
    { id: 2, username: "Eduardo", avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=500", messages: [{ sender: 'received', text: 'Salve! Bora trocar ideia sobre programação?' }] }
];

let activeContactId = null;

// NAVEGAÇÃO ENTRE ABAS
function switchTab(tabName) {
    document.querySelectorAll('.tab-section').forEach(sec => sec.classList.remove('active'));
    document.querySelectorAll('.nav-links li').forEach(li => li.classList.remove('active'));

    if (tabName === 'feed') {
        document.getElementById('feed-section').classList.add('active');
        event.currentTarget.classList.add('active');
    } else if (tabName === 'messages') {
        document.getElementById('messages-section').classList.add('active');
        event.currentTarget.classList.add('active');
        renderChatList();
    } else if (tabName === 'profile') {
        document.getElementById('profile-section').classList.add('active');
        event.currentTarget.classList.add('active');
        renderProfileGrid();
    }
}

// RENDERIZAR FEED E STORIES
function renderFeed() {
    // Stories
    const storiesBar = document.getElementById('storiesBar');
    storiesBar.innerHTML = stories.map(s => `
        <div class="story">
            <img src="${s.avatar}" alt="${s.username}">
            <span>${s.username}</span>
        </div>
    `).join('');

    // Posts
    const feed = document.getElementById('postsFeed');
    feed.innerHTML = posts.map(post => `
        <div class="post">
            <div class="post-header">
                <img src="${post.userAvatar}" alt="${post.username}">
                <span>${post.username}</span>
            </div>
            <img src="${post.imageUrl}" alt="Post image" class="post-img">
            <div class="post-actions">
                <i class="fa-${post.liked ? 'solid' : 'regular'} fa-heart ${post.liked ? 'liked' : ''}" onclick="toggleLike(${post.id})"></i>
                <i class="fa-regular fa-comment"></i>
            </div>
            <div class="post-likes">${post.likes} curtidas</div>
            <div class="post-caption"><span>${post.username}</span>${post.caption}</div>
            <div class="post-comments">
                <div class="comment-list">
                    ${post.comments.map(c => `<div class="comment-item"><span>${c.username}</span>${c.text}</div>`).join('')}
                </div>
            </div>
            <div class="add-comment">
                <input type="text" id="comment-input-${post.id}" placeholder="Adicione um comentário...">
                <button onclick="addComment(${post.id})">Publicar</button>
            </div>
        </div>
    `).join('');
}

// CURTIR POST
function toggleLike(postId) {
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
        renderFeed();
    }
}

// COMENTAR EM POST
function addComment(postId) {
    const input = document.getElementById(`comment-input-${postId}`);
    const text = input.value.trim();
    if (text) {
        const post = posts.find(p => p.id === postId);
        post.comments.push({ username: "João Pedro", text: text });
        input.value = '';
        renderFeed();
    }
}

// MODAL DE NOVO POST
function openNewPostModal() {
    document.getElementById('postModal').style.display = 'flex';
}
function closeNewPostModal() {
    document.getElementById('postModal').style.display = 'none';
}
function createNewPost() {
    const imageUrl = document.getElementById('postImageUrl').value.trim();
    const caption = document.getElementById('postCaption').value.trim();

    if (imageUrl) {
        const newPost = {
            id: posts.length + 1,
            username: "João Pedro",
            // Foto de avatar de um homem aplicada aqui
            userAvatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlDQla9Fnq2lKlQH6UiSbJbsCYNANOYRPGfrbmKsBPtBJ4aNZFQsCrwt0&s=10",
            imageUrl: imageUrl,
            caption: caption,
            likes: 0,
            liked: false,
            comments: []
        };
        posts.unshift(newPost);
        closeNewPostModal();
        document.getElementById('postImageUrl').value = '';
        document.getElementById('postCaption').value = '';
        renderFeed();
    } else {
        alert("Por favor, insira o link de uma imagem válida.");
    }
}

// SISTEMA DE CHAT E MENSAGENS (COM RESPOSTA AUTOMÁTICA)
function renderChatList() {
    const chatList = document.getElementById('chatList');
    chatList.innerHTML = contacts.map(c => `
        <div class="chat-contact" onclick="selectContact(${c.id})">
            <img src="${c.avatar}" alt="${c.username}">
            <span>${c.username}</span>
        </div>
    `).join('');
}

function selectContact(contactId) {
    activeContactId = contactId;
    const contact = contacts.find(c => c.id === contactId);
    
    document.getElementById('activeChatHeader').innerHTML = `<span>${contact.username}</span>`;
    document.getElementById('chatInputArea').style.display = 'flex';
    renderMessages();
}

function renderMessages() {
    const contact = contacts.find(c => c.id === activeContactId);
    const container = document.getElementById('chatMessages');
    
    container.innerHTML = contact.messages.map(m => `
        <div class="message ${m.sender}">${m.text}</div>
    `).join('');
    container.scrollTop = container.scrollHeight;
}

function sendMessage() {
    const input = document.getElementById('messageInput');
    const text = input.value.trim();
    if (text && activeContactId) {
        const contact = contacts.find(c => c.id === activeContactId);
        contact.messages.push({ sender: 'sent', text: text });
        input.value = '';
        renderMessages();

        // Simulação de resposta automática da outra pessoa após 1.5 segundos
        setTimeout(() => {
            const respostasAutomaticas = [
                "Nossa, que legal!",
                "Com certeza, vamos sim!",
                "Haha, verdade!",
                "Depois conversamos mais sobre isso!",
                "Show de bola! 🚀"
            ];
            const respostaAleatoria = respostasAutomaticas[Math.floor(Math.random() * respostasAutomaticas.length)];
            contact.messages.push({ sender: 'received', text: respostaAleatoria });
            renderMessages();
        }, 1500);
    }
}

// PERFIL DO USUÁRIO
function renderProfileGrid() {
    const grid = document.getElementById('profileGrid');
    const userPosts = posts.filter(p => p.username === "João Pedro");
    
    const postCountEl = document.getElementById('userPostCount');
    if (postCountEl) {
        postCountEl.innerText = userPosts.length;
    }
    
    if (userPosts.length === 0) {
        grid.innerHTML = `<p style="grid-column: span 3; text-align: center; padding: 40px; color: #8e8e8e;">Nenhuma publicação ainda.</p>`;
    } else {
        grid.innerHTML = userPosts.map(p => `
            <div class="profile-post-item">
                <img src="" alt="Foto da publicação">
            </div>
        `).join('');
    }
}

// Inicializar aplicativo carregando o feed
renderFeed();