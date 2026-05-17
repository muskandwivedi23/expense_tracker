let text = document.querySelector("#text");
let amount = document.querySelector("#amount");

let addBtn = document.querySelector("#add-btn");

let transactionList = document.querySelector("#transaction-list");

let balance = document.querySelector("#balance");

let total = 0;

addBtn.addEventListener("click", () => {

  let textValue = text.value;
  let amountValue = amount.value;

  if(textValue === "" || amountValue === ""){
    alert("Please fill all fields");
    return;
  }

  total += Number(amountValue);

  balance.innerText = `₹${total}`;

  let div = document.createElement("div");

  div.classList.add("transaction");

  div.innerHTML = `
  
    <span>
      ${textValue} - ₹${amountValue}
    </span>

    <button class="delete-btn">
      Delete
    </button>

  `;

  transactionList.appendChild(div);

  let deleteBtn = div.querySelector(".delete-btn");

  deleteBtn.addEventListener("click", () => {

    total -= Number(amountValue);

    balance.innerText = `₹${total}`;

    div.remove();

  });

  text.value = "";
  amount.value = "";

});