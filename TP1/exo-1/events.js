//1.1
const myInput = document.querySelector('#my-input');
const myButton = document.querySelector('#btn');

function handleClick() {
	window.alert("message");
}

myButton.addEventListener('click', handleClick);

//1.2
const textInput = document.getElementById('text-input');
const textDisplay = document.getElementById('text-display');

if (textInput && textDisplay) {
	textInput.addEventListener('input', () => {
		textDisplay.textContent = textInput.value;
	});
}