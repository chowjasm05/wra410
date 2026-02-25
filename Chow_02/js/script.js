const customSelect = document.getElementById('customSelect');
const selectButton = document.getElementById('selectButton');
const selectDropdown = document.getElementById('selectDropdown');
const selectOptions = selectDropdown.querySelectorAll('a');


selectButton.addEventListener('click', () => {
  customSelect.classList.toggle('active');
  const isExpanded = selectButton.getAttribute('aria-expanded') === 'true' || false;
  selectButton.setAttribute('aria-expanded', !isExpanded);
});

selectOptions.forEach(option => {
  option.addEventListener('click', (e) => {
    e.preventDefault(); 
    selectButton.textContent = option.textContent;
    customSelect.classList.remove('active');
    selectButton.setAttribute('aria-expanded', 'false');
  });
});

window.addEventListener('click', function(e) {
  if (!customSelect.contains(e.target)) {
    customSelect.classList.remove('active');
    selectButton.setAttribute('aria-expanded', 'false');
  }
});

selectButton.addEventListener('click', () => {
  console.log('Selecting character...');
});

selectOptions.forEach(option => {
  option.addEventListener('click', (e) => {
    console.log('Selected character:', e.target.textContent);
  });
});


function changeImage(fileName) {
  let img = document.getElementById('displayImage');
  img.setAttribute('src', fileName);
}


const seriesNameDisplay = document.getElementById('seriesNameDisplay');
const userInput = document.getElementById('userInput');

userInput.addEventListener('input', function() {
  seriesNameDisplay.textContent = userInput.value;
});

userInput.addEventListener('click', () => {
  console.log('Entering series name and theme...');
});

userInput.addEventListener("input", () => {
    console.log("Current value:", userInput.value);
});


const quantitySelect = document.getElementById('quantity');

quantitySelect.addEventListener('click', () => {
  console.log('Selecting quantity...');
});

quantitySelect.addEventListener('change', (e) => {
  console.log('Selected quantity:', e.target.value);
});


const fileInput = document.getElementById('file-upload');
const fileNameDisplay = document.getElementById('file-name-display');

fileInput.addEventListener('change', function() {
    if (this.files && this.files.length > 0) {
        fileNameDisplay.textContent = this.files[0].name;
    } 
    else {
        fileNameDisplay.textContent = 'No file selected';
    }
});

fileInput.addEventListener('click', () => {
  console.log('Choosing file...');
})

fileInput.addEventListener('change', function(e) {
  const files = e.target.files;
  if (files && files.length > 0) {
    console.log('File uploaded');
    console.log('File name:', files[0].name);
    console.log('File size:', files[0].size, 'bytes');
    console.log('File type:', files[0].type);
  } else {
    console.log('No file selected.');
  }
});


const clickButton = document.querySelector(".clickButton");

clickButton.addEventListener("click", () => {
	console.log("Design submitted!");
});

const closeButton = document.getElementById('close-button');
const popupOverlay = document.getElementById('popup-overlay');


function openPopup() {
    popupOverlay.classList.add('show-popup');
}

function closePopup() {
    popupOverlay.classList.remove('show-popup');
}

clickButton.addEventListener('click', () => {
  console.log("Popup opened");
  openPopup();
});
closeButton.addEventListener('click', () => {
  console.log("Popup closed");
  closePopup();
});