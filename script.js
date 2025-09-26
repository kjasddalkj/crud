// variables decratiation
var productTitile = document.getElementById("Product_title");
var Price = document.getElementById("Price");
var productcateory = document.getElementById("prouduct-category");
var productDescrption = document.getElementById("product-descrption");
var ProductImage = document.getElementById("Product-image");
var myBtn = document.getElementById("myBtn");
var titleError = document.getElementById("titleError")
var PriceError = document.getElementById("PriceError")
var globalIndex;
//storage array
if(localStorage.getItem("productList") == null){
  var productList = [];
}else {
  productList= JSON.parse(localStorage.getItem("productList"));
  displayProduct(productList);
}

// add product
function addProduct() {

  if(myBtn.innerHTML == "Update"){
    console.log("object")
    productList[globalIndex].title = productTitile.value;
    productList[globalIndex].price = Price.value
    productList[globalIndex].category = productcateory.value;
    productList[globalIndex].description = productDescrption.value;
    if(ProductImage.files.length > 0) {
      productList[globalIndex].img = "../images/products/" + ProductImage.files[0].name
    }
    myBtn.innerHTML = "Add Product"
  }else {
      if(validatetitle()&&validatePrice()){
          var product = {
    title: productTitile.value,
    price: Price.value,
    category: productcateory.value,
    description: productDescrption.value,
    img: ProductImage.files > 0? "../images/products/" + ProductImage.files[0].name:"../images/products/1.jpg",
  };
  
  productList.push(product);
  }


  }

  console.log(productList);
  clearInputs();
  saveToLocalStorage(productList)
  displayProduct(productList)
}
//clear inputs
function clearInputs() {
  productTitile.value = "";
  Price.value = "";
  productcateory.value = "";
  productDescrption.value = "";
  ProductImage.value = "";
}

// var clearInputs=()=>{
//       productTitile.value = "";
//   Price.value = "";
//   productcateory.value = "";
//   productDescrption.value = "";
//   ProductImage.value = "";
// }
//display product 
function displayProduct(productList){
    var cartona = ``;
    for(var i=0;i<productList.length;i++) {
        cartona+= `
                <div class="col-12 col-md-6 col-lg-3">
                  <div class="card" style="width: 18rem">
            <img src="${productList[i].img}" class="card-img-top" alt="..." />
            <div class="card-body">
              <h5 class="card-title">${productList[i].title}</h5>
              <h5 class="card-title">${productList[i].price}</h5>
              <h3 style="color: blue;">${productList[i].category}</h3>
              <p class="card-text">
                    ${productList[i].description}
              </p>
              <button class="btn btn-primary" onclick="UpdateProduct(${i})">edit</button>
              <button class="btn btn-danger" onclick="deleteProduct(${i})">delete</button>
            </div>
          </div>
        </div>
        `
    }
    document.getElementById("displayRow").innerHTML = cartona
}

//save to local storage 
function saveToLocalStorage(productList){
  localStorage.setItem("productList",JSON.stringify(productList))
}
//delete product 

function deleteProduct(idx){
  productList.splice(idx,1);
  saveToLocalStorage(productList)
  displayProduct(productList)
  console.log("delete",idx);
}

// update product 

function UpdateProduct(idx){
      console.log( productList[globalIndex].img.getAttribute("src"))
  myBtn.innerHTML="Update"
  globalIndex = idx
  console.log("upadte",idx);
      productTitile.value = productList[idx].title;
    Price.value = productList[idx].price;
    productcateory.value = productList[idx].category;
    productDescrption.value = productList[idx].description;
}
// validation title
function validatetitle(){
  var regex = /^[A-Z][a-z]{3,9}$/
  if(regex.test(productTitile.value)){
    titleError.classList.add("d-none")
    productTitile.classList.add("is-valid")
    productTitile.classList.remove("is-invalid")
    return true;
    
  }else {
    titleError.classList.remove("d-none")
        productTitile.classList.remove("is-valid")
    productTitile.classList.add("is-invalid")
    return false
  }
}
// validation gemail 
function validatePrice(){
   var regex =/^(100(\.00?)?|[1-9]\d?(\.\d{1,2})?)$/;


   if(regex.test(Price.value)){
        PriceError.classList.add("d-none")
    Price.classList.add("is-valid")
    Price.classList.remove("is-invalid")
    return true;
   }else {
            PriceError.classList.remove("d-none")
    Price.classList.remove("is-valid")
    Price.classList.add("is-invalid")
    return false;
   }
}

// function searchInput
function SearchInput(value) {
  var cartona = ``;
  for(var i =0;i<productList.length;i++){
    if(productList[i].title.toLowerCase().includes(value.toLowerCase())){
              cartona+= `
                <div class="col-12 col-md-6 col-lg-3">
                  <div class="card" style="width: 18rem">
            <img src="${productList[i].img}" class="card-img-top" alt="..." />
            <div class="card-body">
              <h5 class="card-title">${productList[i].title}</h5>
              <h5 class="card-title">${productList[i].price}</h5>
              <h3 style="color: blue;">${productList[i].category}</h3>
              <p class="card-text">
                    ${productList[i].description}
              </p>
              <button class="btn btn-primary" onclick="UpdateProduct(${i})">edit</button>
              <button class="btn btn-danger" onclick="deleteProduct(${i})">delete</button>
            </div>
          </div>
        </div>
        `
    }
    document.getElementById("displayRow").innerHTML = cartona

  }


}