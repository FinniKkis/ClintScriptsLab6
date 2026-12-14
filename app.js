const form = document.querySelector("form");
const nameInput = document.querySelector("#name");
const commentInput = document.querySelector("#comment");
const error = document.querySelector("#error");
const comments = document.querySelector("#comments");
const count = document.querySelector("#count");
const empty = document.querySelector("#empty");

function updateCount() {
    const total = comments.childElementCount;
    count.textContent = total;
    empty.hidden = total > 0;
}

function addComment(name, text) {
    const item = document.createElement("li");
    const author = document.createElement("strong");
    const time = document.createElement("time");
    const message = document.createElement("p");
    const removeButton = document.createElement("button");

    author.textContent = name;
    message.textContent = text;
    time.textContent = new Date().toLocaleTimeString("ru-RU", {
        hour: "2-digit",
        minute: "2-digit"
    });

    removeButton.textContent = "Удалить";
    removeButton.addEventListener("click", () => {
        item.remove();
        updateCount();
    });

    item.append(author, time, removeButton, message);
    comments.prepend(item);
    updateCount();
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const text = commentInput.value.trim();

    if (name.length < 2 || name.length > 30) {
        error.textContent = "Введите имя длиной от 2 до 30 символов.";
        nameInput.focus();
        return;
    }

    if (text.length < 1 || text.length > 200) {
        error.textContent = "Введите комментарий длиной от 1 до 200 символов.";
        commentInput.focus();
        return;
    }

    error.textContent = "";
    addComment(name, text);
    form.reset();
});
