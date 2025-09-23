const flipSound = document.getElementById('flipSound');

document.addEventListener('DOMContentLoaded', () => {
	const $ = s => document.querySelector(s);
	const $$ = s => document.querySelectorAll(s);

	const body = document.body;
	const greeting = $('#greetingModal');
	const contact = $('#contactModal');
	const contactForm = $('#contactForm');
	const open = m => { if (!m) return; m.classList.add('open'); m.hidden = false; body.classList.add('modal-open'); };
	const close = m => { if (!m) return; m.classList.remove('open'); setTimeout(() => { m.hidden = true; if (!$('.modal-overlay.open')) body.classList.remove('modal-open'); }, 250); };

	if (greeting) {
		const setGreeting = () => {
			const h = new Date().getHours();
			$('#greetingText').textContent = h < 12 ? 'Good Morning People!' : h < 18 ? 'Good Afternoon People!' : 'Good Evening People!';
		};
		setGreeting();
		open(greeting);
	}

	contactForm?.addEventListener('submit', e => {
		e.preventDefault();
		if (contactForm.reportValidity && !contactForm.reportValidity()) return;
		const sendBtn = contactForm.querySelector('button[type="submit"]');
		sendBtn?.setAttribute('disabled', '');
		if (sendBtn) sendBtn.textContent = 'Sent!';
		const note = document.createElement('p');
		note.textContent = 'Thanks! Your message has been noted.';
		note.style.marginTop = '0.5rem';
		contactForm.appendChild(note);
		setTimeout(() => {
			sendBtn?.removeAttribute('disabled');
			if (sendBtn) sendBtn.textContent = 'Send';
			note.remove();
			contactForm.reset();
			close(contact);
		}, 1200);
	});

	document.addEventListener('click', e => {
		const anchor = e.target.closest('a[href^="#"]');
		if (anchor) {
			e.preventDefault();
			$(anchor.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth' });
		}

		const press = e.target.closest('.btn, .social-link, .skill-tag');
		if (press) {
			press.style.transform = 'scale(0.95)';
			setTimeout(() => { press.style.transform = ''; }, 150);
		}

		if (e.target.closest('#flipBtn')) {
			body.classList.toggle('flipped');
			if (flipSound) { flipSound.currentTime = 0; flipSound.play().catch(() => {}); }
		}

		if (e.target.closest('#contactOpen')) { e.preventDefault(); open(contact); }
		if (e.target.closest('#greetingModal .modal-close')) close(greeting);
		if (e.target.closest('#contactModal .modal-close')) close(contact);
		if (e.target.classList.contains('modal-overlay')) close(e.target);
	});

	document.addEventListener('keydown', e => {
		if (e.key === 'Escape') $$('.modal-overlay.open').forEach(close);
	});
});

window.addEventListener('load', () => {
	document.body.style.opacity = '0';
	document.body.style.transition = 'opacity .5s ease-in';
	requestAnimationFrame(() => requestAnimationFrame(() => { document.body.style.opacity = '1'; }));
});