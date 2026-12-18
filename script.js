let books = [
  { id: "B01", title: "JavaScript Basics", price: "15", category: "Programming" },
  { id: "B02", title: "Computer Networks", price: "20", category: "Networking" }
];

let editIndex = -1;
let deleteIndex = -1;

const bookForm = document.getElementById("bookForm");
const bookTable = document
  .getElementById("bookTable")
  .getElementsByTagName("tbody")[0];

const deleteModal = document.getElementById("deleteModal");
const deleteMessage = document.getElementById("deleteMessage");

function cleanPrice(value) {
  return String(value).replace("$", "").trim();
}

function formatPrice(value) {
  const cleaned = cleanPrice(value);
  if (cleaned === "") {
    return "$0";
  }
  return "$" + cleaned;
}

function renderTable() {
  bookTable.innerHTML = "";

  for (let i = 0; i < books.length; i++) {
    const book = books[i];
    const row = bookTable.insertRow();
    row.innerHTML = `
      <td>${book.id}</td>
      <td>${book.title}</td>
      <td>${formatPrice(book.price)}</td>
      <td>${book.category}</td>
      <td>
        <button type="button" class="action-btn" onclick="editBook(${i})">Edit</button>
        <button type="button" class="action-btn delete" onclick="deleteBook(${i})">Delete</button>
      </td>
    `;
  }
}

function resetForm() {
  bookForm.reset();
  document.getElementById("bookId").setCustomValidity("");
  editIndex = -1;
  document.getElementById("addBook").textContent = "Add Book";
  document.getElementById("cancelBtn").style.display = "none";
}

document.getElementById("bookId").addEventListener("input", function () {
  this.setCustomValidity("");
});

bookForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const id = document.getElementById("bookId").value.trim();
  const title = document.getElementById("bookTitle").value.trim();
  const price = cleanPrice(document.getElementById("bookPrice").value);
  const category = document.getElementById("bookCategory").value;

  let isDuplicateId = false;
  for (let i = 0; i < books.length; i++) {
    if (editIndex !== -1 && i === editIndex) {
      continue;
    }
    if (books[i].id.toLowerCase() === id.toLowerCase()) {
      isDuplicateId = true;
      break;
    }
  }

  if (isDuplicateId) {
    const idInput = document.getElementById("bookId");
    idInput.setCustomValidity(`Book ID "${id}" already exists. Duplicate ID is not allowed.`);
    idInput.reportValidity();
    return;
  }

  const bookData = {
    id: id,
    title: title,
    price: price,
    category: category
  };

  if (editIndex === -1) {
    books.push(bookData);
  } else {
    books[editIndex] = bookData;
  }

  renderTable();
  resetForm();
});

function editBook(index) {
  const book = books[index];
  const idInput = document.getElementById("bookId");

  idInput.value = book.id;
  idInput.setCustomValidity("");
  document.getElementById("bookTitle").value = book.title;
  document.getElementById("bookPrice").value = cleanPrice(book.price);
  document.getElementById("bookCategory").value = book.category;

  editIndex = index;
  document.getElementById("addBook").textContent = "Update Book";
  document.getElementById("cancelBtn").style.display = "inline-block";
}

function cancelEdit() {
  resetForm();
}

function deleteBook(index) {
  deleteIndex = index;
  const book = books[index];
  deleteMessage.textContent = `Are you sure you want to delete "${book.title}"?`;
  deleteModal.classList.add("show");
}

function confirmDelete() {
  if (deleteIndex !== -1) {
    books.splice(deleteIndex, 1);

    if (editIndex === deleteIndex) {
      resetForm();
    } else if (editIndex > deleteIndex) {
      editIndex--;
    }

    renderTable();
  }
  closeDeleteModal();
}

function closeDeleteModal() {
  deleteModal.classList.remove("show");
  deleteIndex = -1;
}

document.getElementById("cancelBtn").style.display = "none";
renderTable();
