
    async function loadPets() {
    try {
        const response = await fetch("http://localhost:8080/api/pets");

        const pets = await response.json();

        console.log(pets);

        displayPets(pets);

    } catch (error) {
        console.error("Error loading pets:", error);
    }
}

function displayPets(pets) {

    const petsContainer = document.getElementById("pets-container");

    petsContainer.innerHTML = "";

    pets.forEach(pet => {

        const card = document.createElement("div");

        card.innerHTML = `
            <h3>${pet.name}</h3>
            <p>${pet.breed}</p>
            <p>${pet.age}</p>
        `;

        petsContainer.appendChild(card);
    });
}

loadPets();


let likedPets=[];
let reportedPets=[];

/* RENDER PETS */
function renderPets(list){
petContainer.innerHTML=list.map(p=>`
<div class="pet-card">
<div class="pet-img" style="background-image:url('${p.img}')"></div>
<div class="pet-info">
<h3>${p.name}</h3>
<p>${p.breed}</p>
<div class="actions">
<button class="btn-love" onclick="toggleLike('${p.name}')">❤</button>
<button class="btn-adopt" onclick="openModal()">Adopt Me</button>
</div>
</div>
</div>`).join("");
}

/* LIKE PETS */
function toggleLike(name){
const pet=pets.find(p=>p.name===name);
const idx=likedPets.findIndex(p=>p.name===name);
idx===-1 ? likedPets.push(pet) : likedPets.splice(idx,1);
renderLiked();
}

function renderLiked(){
likedContainer.innerHTML=likedPets.map(p=>`
<div class="pet-card">
<div class="pet-img" style="background-image:url('${p.img}')"></div>
<div class="pet-info"><h3>${p.name}</h3><p>${p.breed}</p></div>
</div>`).join("");
}

/* SEARCH */
function handleSearch(){
const q=searchInput.value.toLowerCase();
renderPets(pets.filter(p=>p.name.toLowerCase().includes(q)||p.breed.toLowerCase().includes(q)));
}

/* MODALS */
function openModal(){ adoptModal.style.display="block"; }
function closeModal(){ adoptModal.style.display="none"; }
function submitAdoption(e){ e.preventDefault(); alert("Adoption request submitted!"); closeModal(); }

function openRescueModal(){ rescueModal.style.display="block"; }
function closeRescueModal(){ rescueModal.style.display="none"; }

/* REPORTED ANIMALS */
function submitRescue(e){
e.preventDefault();
const img=URL.createObjectURL(rImg.files[0]);
reportedPets.unshift({
img,
type:rType.value,
location:rLocation.value,
condition:rCondition.value
});
renderReported();
closeRescueModal();
e.target.reset();
}

function renderReported(){
reportedContainer.innerHTML=reportedPets.map(p=>`
<div class="pet-card">
<div class="pet-img" style="background-image:url('${p.img}')"></div>
<div class="pet-info">
<h3>${p.type}</h3>
<p>${p.location}</p>
<p>${p.condition}</p>
</div>
</div>`).join("");
}

renderPets(pets);
