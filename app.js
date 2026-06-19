// console.log("Hello")

const productBtn = document.querySelector("#productBtn");
const productContainer = document.querySelector(".card-container");
const closeBtn = document.querySelector(".close");
const foam = document.querySelector("form");
const modal = document.querySelector("#overlay");
const createBtn = document.querySelector("#createProduct");
const productArr = JSON.parse(localStorage.getItem('product')) || [];

let updateIndex = null;


let ui = () => {
  productContainer.innerHTML = "";
  
  productArr.forEach((elem,index) => {
    productContainer.innerHTML += `<div class="card-product">
    <img src="${elem.image}" alt="">
    <div class="card-bottom">
    <h2 class="title">${elem.title}</h2>
    <p class="description">${elem.description}</p>
    <b class="price">${elem.price}</b>
    <div class="card-btns"><button id="update" onclick="updateProduct('${elem.title}')" >Update</button><button id="delete" onclick="deleteProduct('${index}')" >Delete</button></div>
    </div>
    </div>`;
  });
};

ui()


productBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

foam.addEventListener("submit", (e) => {
  e.preventDefault();

  let title = e.target[0].value;
  let image = e.target[1].value;
  let price = e.target[2].value;
  let description = e.target[3].value;

  
  // console.log(!title === "");

  if (
    title.trim() === "" ||
    image.trim() === "" ||
    price.trim() === "" ||
    description.trim() === ""
  ) {
    Swal.fire({
      title: "Please fill all the fields!",
      icon: "info"
    });
    return;
  }

  if(description.length >= 40){
        Swal.fire({
      title: "Maximum 5 words!",
      icon: "info"
    });   
    return;
  }

    let obj = {
    title,
    image,
    price,
    description
  };

  if(updateIndex !== null){
    productArr[updateIndex] = obj ;
    updateIndex = null;
    localStorage.setItem('product',JSON.stringify(productArr))
  }else{
    productArr.push(obj);
    localStorage.setItem('product', JSON.stringify(productArr))
  }

  ui();
  foam.reset();
  modal.style.display = "none";
});



const updateProduct = (title)=>{
  modal.style.display = "flex";
  let product = productArr.find( (elem )=> elem.title === title)
  updateIndex = productArr.findIndex((elem )=> elem.title === title)
  console.log(product);
  foam.firstElementChild.textContent = "Update Product";
  foam[0].value = product.title ;
  foam[1].value = product.image ;
  foam[2].value = product.price ;
  foam[3].value = product.description ;
  foam[4].textContent = "Update"
}

const deleteProduct = (idx)=>{
  productArr.splice(idx,1);
  
  localStorage.setItem('product',JSON.stringify(productArr))
  ui();
}


