const sampleListings = [
  { product: "5mm LED pack (10 pcs)", shop: "Shree Components", location: "Raviwar Peth, Pune", category: "Components", price: 25, email: "shree@example.com" },
  { product: "220Ω resistors (10 pcs)", shop: "Circuit Corner", location: "Budhwar Peth, Pune", category: "Components", price: 15, email: "circuit@example.com" },
  { product: "9V battery", shop: "Spark Electricals", location: "Camp, Pune", category: "Power", price: 35, email: "spark@example.com" },
  { product: "USB-C cable, 1m", shop: "Modern Electronics", location: "Deccan, Pune", category: "Cables", price: 99, email: "modern@example.com" },
  { product: "Mini screwdriver set", shop: "Maker's Shelf", location: "Kothrud, Pune", category: "Tools", price: 120, email: "makers@example.com" },
  { product: "Breadboard, 400 point", shop: "Shree Components", location: "Raviwar Peth, Pune", category: "Components", price: 75, email: "shree@example.com" }
];

const grid = document.querySelector("#supplier-grid");
const searchInput = document.querySelector("#search-input");
const categoryFilter = document.querySelector("#category-filter");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const listingForm = document.querySelector("#listing-form");
const formMessage = document.querySelector("#form-message");

let addedListings = [];

try {
  const savedListings = localStorage.getItem("partlink-listings");
  if (savedListings) {
    const parsedListings = JSON.parse(savedListings);
    if (Array.isArray(parsedListings)) addedListings = parsedListings;
  }
} catch (error) {
  formMessage.textContent = "Saved listings could not be loaded in this browser.";
  formMessage.classList.add("error");
}

function createCard(listing) {
  const card = document.createElement("article");
  card.className = "supplier-card";

  const top = document.createElement("div");
  top.className = "card-top";
  const category = document.createElement("span");
  category.className = "category-tag";
  category.textContent = listing.category;
  const availability = document.createElement("span");
  availability.className = "availability";
  availability.textContent = "Local supplier";
  top.append(category, availability);

  const product = document.createElement("h3");
  product.textContent = listing.product;
  const shop = document.createElement("p");
  shop.className = "shop-name";
  shop.textContent = listing.shop;
  const location = document.createElement("p");
  location.className = "card-location";
  location.textContent = `⌖ ${listing.location}`;

  const footer = document.createElement("div");
  footer.className = "card-footer";
  const price = document.createElement("span");
  price.className = "card-price";
  price.textContent = `₹${Number(listing.price).toLocaleString("en-IN")}`;
  const contact = document.createElement("a");
  contact.className = "contact-link";
  contact.href = `mailto:${encodeURIComponent(listing.email)}?subject=${encodeURIComponent(`Enquiry about ${listing.product}`)}`;
  contact.textContent = "Contact supplier ↗";
  footer.append(price, contact);
  card.append(top, product, shop, location, footer);
  return card;
}

function renderListings() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const listings = [...sampleListings, ...addedListings].filter((listing) => {
    const searchableText = `${listing.product} ${listing.shop} ${listing.location} ${listing.category}`.toLowerCase();
    return searchableText.includes(query) && (category === "all" || listing.category === category);
  });

  grid.replaceChildren(...listings.map(createCard));
  resultsCount.textContent = `${listings.length} ${listings.length === 1 ? "listing" : "listings"} found`;
  emptyState.hidden = listings.length > 0;
}

searchInput.addEventListener("input", renderListings);
categoryFilter.addEventListener("change", renderListings);

listingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(listingForm);
  const listing = {
    shop: formData.get("shop").trim(),
    location: formData.get("location").trim(),
    product: formData.get("product").trim(),
    category: formData.get("category"),
    price: Number(formData.get("price")),
    email: formData.get("email").trim()
  };

  try {
    const updatedListings = [...addedListings, listing];
    localStorage.setItem("partlink-listings", JSON.stringify(updatedListings));
    addedListings = updatedListings;
    listingForm.reset();
    formMessage.textContent = "Your listing has been added on this device.";
    formMessage.classList.remove("error");
    renderListings();
  } catch (error) {
    formMessage.textContent = "Could not save your listing. Check browser storage and try again.";
    formMessage.classList.add("error");
  }
});

renderListings();
