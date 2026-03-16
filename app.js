const $body = document.querySelector("body");
const $dialog = document.querySelector("dialog");
const $form = document.querySelector("form");
const $code = document.querySelector("code");
const $lightChange = document.querySelector("#menu-span-status");
const $glowstone = document.querySelector("img");
const $light = document.querySelector("#light");

let etat = false;

function changeGlowOn() {
	$glowstone.src = "./assets/glowstone-on.webp";
}
function changeGlowOff() {
	$glowstone.src = "./assets/glowstone-off.webp";
}
$light.addEventListener("click", () => {
	$dialog.showModal();
});
$form.addEventListener("submit", () => {
	if (etat == true) {
		$body.classList.remove("light-off");
		$body.classList.add("light-on");
		changeGlowOn();
		$lightChange.textContent = "OFF";
		$code.textContent = "OFF";
		etat = false;
	} else {
		$body.classList.remove("light-on");
		$body.classList.add("light-off");
		changeGlowOff();
		$lightChange.textContent = "ON";
		$code.textContent = "ON";
		etat = true;
	}
});
