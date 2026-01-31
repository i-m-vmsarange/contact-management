// //1. Wire up this search pattern app so that inputting
//    a full or partial name brings up the matching
//    contact or contacts.
import { contactsArr } from "./contactData.js";

const patternSearchInput = document.getElementById("pattern-search-input");
const patternSearchSubmit = document.getElementById("pattern-search-submit");
const contactDisplay = document.getElementById("contact-display");

patternSearchSubmit.addEventListener("click", function () {
  contactDisplay.innerHTML = "";
  findMatchingContacts(contactsArr, patternSearchInput.value);
  patternSearchInput.value = "";
});

function findMatchingContacts(contactsArr, pattern) {
  const regex = new RegExp(pattern, "i");

  contactsArr
    .filter((contact) => {
      return regex.test(contact.name);
    })
    .forEach((contact) => {
      renderContact(contact);
    });
}

function renderContact(contact) {
  const contactCard = document.createElement("aside");
  contactCard.classList.add("contact-card");

  const name = document.createElement("p");
  const email = document.createElement("p");
  const phoneNumber = document.createElement("p");

  name.textContent = contact.name;
  email.textContent = contact.email;
  phoneNumber.textContent = contact.phone;

  contactCard.appendChild(name);
  contactCard.appendChild(email);
  contactCard.appendChild(phoneNumber);

  contactDisplay.appendChild(contactCard);
}
