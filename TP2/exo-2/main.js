const commentsList = document.getElementById("comments");
const commentsCounter = document.getElementById("comments-counter");
const commentTemplate = document.getElementById("comment-template");
const commentForm = document.getElementById("commentForm");
const apiComments = "https://dummyjson.com/comments"; //lien pour les commentaires sur Yaak
const apiUsers = "https://dummyjson.com/users";

//fetchComments réucpére les 10 derniers commentaires
async function fetchComments() {
  const res = await fetch(`${apiComments}?limit=10&sort=desc`);
  const data = await res.json();
  return data.comments;
}

//fechUser récupére les infos d'un utilisateur avec son ID
async function fetchUser(userId) {
  const res = await fetch(`${apiUsers}/${userId}`);
  return res.json();
}

//renderComment affiche un commentaire dans la liste
async function renderComment(comment) {
  const user = await fetchUser(comment.user.id);
  const clone = commentTemplate.content.cloneNode(true);

  clone.querySelector(".comment-author-photo").src = user.image;
  clone.querySelector(".comment-author-name").textContent = `${user.firstName} ${user.lastName}`;
  clone.querySelector(".comment-content").textContent = comment.body;

  commentsList.appendChild(clone);

  commentsCounter.textContent =
    parseInt(commentsCounter.textContent, 10) + 1;
}

//loadComments charge et affiche les commentaires
async function loadComments() {
  commentsList.innerHTML = "";
  commentsCounter.textContent = 0;
  const comments = await fetchComments();
  for (const c of comments) {
    await renderComment(c);
  }
}

//Gestion du formulaire
commentForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const userId = document.getElementById("userId").value;
  const commentText = document.getElementById("commentText").value;

  const res = await fetch(`${apiComments}/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      body: commentText,
      postId: 1,
      userId: parseInt(userId, 10),
    }),
  });

  const newComment = await res.json();

  if (newComment && newComment.id) {
    await renderComment(newComment);
    commentForm.reset();
  } else {
    alert("Erreur");
  }
});

loadComments();