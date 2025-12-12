let rowData = document.getElementById("rowData");
let closeBtn = document.getElementById("close-btn");
let showBtn = document.getElementById("show-btn");
let linksEle = document.getElementById("links");

let searchBtn = document.getElementById("search-btn");
let categoriesBtn = document.getElementById("categories-btn");
let areaBtn = document.getElementById("area-btn");
let ingredientsBtn = document.getElementById("ingredients-btn");
let contactBtn = document.getElementById("contact-btn");

let searchContainer = document.getElementById("searchContainer");


showBtn.addEventListener("click", function () {
  showBtn.classList.add("d-none")
  closeBtn.classList.remove("d-none")
  linksEle.classList.add("show")

})
closeBtn.addEventListener("click", function () {
  showBtn.classList.remove("d-none")
  closeBtn.classList.add("d-none")
  linksEle.classList.remove("show")
})

// get meals detais
async function getMealDetails(id) {
  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
  );
  let data = await response.json();
  let meal = data.meals[0];
  displayMealDetails(meal);
}

function displayMealDetails(meal) {
  console.log(meal)
  let cartona = `
  <div class="col-md-4">
      <img class="w-100 rounded-3" src="${meal.strMealThumb}"
          alt="">
          <h2>${meal.strMeal}</h2>
  </div>
  <div class="col-md-8">
      <h2>Instructions</h2>
      <p>${meal.strInstructions}</p>
      <h3><span class="fw-bolder">Area : </span>${meal.strArea}</h3>
      <h3><span class="fw-bolder">Category : </span>${meal.strCategory}</h3>
      <h3>Recipes :</h3>
      <ul class="list-unstyled d-flex g-3 flex-wrap">
          ${meal.ingredients}
      </ul>

      <h3>Tags :</h3>
      <ul class="list-unstyled d-flex g-3 flex-wrap">
          ${meal.tagsStr}
      </ul>

      <a target="_blank" href="${meal.strSource}" class="btn btn-success">Source</a>
      <a target="_blank" href="${meal.strYoutube}" class="btn btn-danger">Youtube</a>
  </div>`;
  rowData.innerHTML = cartona
}


// Get Categories Btn
categoriesBtn.addEventListener("click", async function () {
  let response = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
  let data = await response.json();
  let mealsCategories = data.categories
  console.log(mealsCategories)
  displayMealsCategories(mealsCategories)
})


function displayMealsCategories(mealsCategories) {
  let cartona = "";

  for (let i = 0; i < mealsCategories.length; i++) {
    cartona += `
      <div class="col-md-3">
        <div onclick="getCategoryMeals('${mealsCategories[i].strCategory}')" class="meal position-relative overflow-hidden rounded-2 cursor-pointer">
            <img class="w-100" src="${mealsCategories[i].strCategoryThumb}" alt="" srcset="">
            <div class="meal-layer position-absolute text-center text-black p-2">
                <h3>${mealsCategories[i].strCategory}</h3>
                <p>${mealsCategories[i].strCategoryDescription.split(" ").slice(0, 20).join(" ")}</p>
            </div>
        </div>
      </div>
        `
  }
  rowData.innerHTML = cartona

}

// Get Area
areaBtn.addEventListener("click", async function () {
  let response = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?a=list");
  let data = await response.json()
  let mealsArea = data.meals;
  console.log(mealsArea)
  displayMealsArea(mealsArea)
})

// Display Meals Area
function displayMealsArea(mealsArea) {
  let cartona = "";
  for (let i = 0; i < mealsArea.length; i++) {
    cartona += `
        <div class="col-md-3">
                <div onclick="getAreaMeals('${mealsArea[i].strArea}')" class="rounded-2 text-center cursor-pointer">
                        <i class="fa-solid fa-house-laptop fa-4x"></i>
                        <h3>${mealsArea[i].strArea}</h3>
                </div>
        </div>
        `
  }

  rowData.innerHTML = cartona
}

// Get Ingredeints
ingredientsBtn.addEventListener("click", async function () {
  let response = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?i=list")
  let data = await response.json();
  let mealsIng = data.meals.slice(0, 20)
  console.log(mealsIng)
  displayMealsIngredients(mealsIng)
})

// Display Ingredients
function displayMealsIngredients(mealsIng) {
  let cartoona = "";

  for (let i = 0; i < mealsIng.length; i++) {
    cartoona += `
        <div class="col-md-3">
                <div onclick="getIngredientsMeals('${mealsIng[i].strIngredient}')" class="rounded-2 text-center cursor-pointer">
                        <i class="fa-solid fa-drumstick-bite fa-4x"></i>
                        <h3>${mealsIng[i].strIngredient}</h3>
                        <p>${mealsIng[i].strDescription.split(" ").slice(0, 20).join(" ")}</p>
                </div>
        </div>
        `
  }

  rowData.innerHTML = cartoona
}



async function getCategoryMeals(category) {
  rowData.innerHTML = ""

  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
  response = await response.json()


  displayMeals(response.meals.slice(0, 20))

}


async function getAreaMeals(area) {
  rowData.innerHTML = ""

  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`)
  response = await response.json()


  displayMeals(response.meals.slice(0, 20))


}


async function getIngredientsMeals(ingredients) {
  rowData.innerHTML = ""

  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredients}`)
  response = await response.json()

  displayMeals(response.meals.slice(0, 20))

}


function displayMeals(arr) {
  let cartoona = "";

  for (let i = 0; i < arr.length; i++) {
    cartoona += `
        <div class="col-md-3">
                <div onclick="getMealDetails('${arr[i].idMeal}')" class="meal position-relative overflow-hidden rounded-2 cursor-pointer">
                    <img class="w-100" src="${arr[i].strMealThumb}" alt="" srcset="">
                    <div class="meal-layer position-absolute d-flex align-items-center text-black p-2">
                        <h3>${arr[i].strMeal}</h3>
                    </div>
                </div>
        </div>
        `
  }

  rowData.innerHTML = cartoona
}


// Search Container
searchBtn.addEventListener("click", function () {
  rowData.innerHTML = ""
  searchContainer.innerHTML = `
  <div class="row py-4">
        <div class="col-md-6 ">
            <input onkeyup="searchByName(this.value)" class="form-control bg-transparent text-white" type="text" placeholder="Search By Name">
        </div>
        <div class="col-md-6">
            <input onkeyup="searchByFLetter(this.value)" maxlength="1" class="form-control bg-transparent text-white" type="text" placeholder="Search By First Letter">
        </div>
    </div>
  `
  console.log(searchContainer)
})


// Search By Name
async function searchByName(value) {
  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${value}`)
  let data = await response.json()
  let meals = data.meals;
  console.log(meals)
  displayMeals(meals)
}

// Search By Letter
async function searchByFLetter(value) {
  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${value}`)
  let data = await response.json();
  let meals = data.meals;
  displayMeals(meals)
}


// Contact Btn
contactBtn.addEventListener("click", function () {

  let cartona = `

  <div class="col-md-6">
            <input id="nameInput" type="text" class="form-control" placeholder="Enter Your Name">
          </div>
          <div class="col-md-6">
            <input id="nameInput" type="text" class="form-control" placeholder="Enter Your Name">
          </div>
          <div class="col-md-6">
            <input id="nameInput" type="text" class="form-control" placeholder="Enter Your Name">
          </div>
          <div class="col-md-6">
            <input id="nameInput" type="text" class="form-control" placeholder="Enter Your Name">
          </div>
          <div class="col-md-6">
            <input id="nameInput" type="text" class="form-control" placeholder="Enter Your Name">
          </div>
          <div class="col-md-6">
            <input id="nameInput" type="text" class="form-control" placeholder="Enter Your Name">
          </div>
          <button id="submitBtn" disabled="" class="btn btn-outline-danger px-2 mt-3">Submit</button>
  
  `
  rowData.innerHTML = cartona
})