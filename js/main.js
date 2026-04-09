const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');

btn.addEventListener('click', () => {
	nav.classList.toggle('menu-open');
});
const form = document.getElementById('myForm');
	const responseMessage = document.getElementById('responseMessage');

	form.addEventListener('submit', function (e) {
		e.preventDefault();

		const formData = new FormData(form);


		const data = new URLSearchParams();


		data.append('entry.1757244064', formData.get('name'));
		data.append('entry.1074276757', formData.get('phone'));
		data.append('entry.839737590', formData.get('question'));

		const googleFormURL = 'https://docs.google.com/forms/d/e/1FAIpQLSfU8-aNLwBUZwXRn67TIWMp4b9A_QLKMqQaNDOc-FbWirfPlg/formResponse';

		fetch(googleFormURL, {
			method: 'POST',
			body: data,
			mode: 'no-cors' 
		})
			.then(() => {
				const submitButton = form.querySelector('button[type="submit"]');
				submitButton.textContent = 'Надіслано!';
				submitButton.disabled = true;

				setTimeout(() => {
					submitButton.textContent = 'Надіслати!';
					submitButton.disabled = false;
					form.reset();
				}, 5000);
			})
			.catch(() => {
				responseMessage.textContent = 'Сталася помилка, спробуйте пізніше.';
				responseMessage.style.display = 'block';
				setTimeout(() => {
					responseMessage.style.display = 'none';
				}, 5000);
			});
	});