import { validEmail } from '$lib/utils';

export function validateForm(contactData, contactErrors) {
	let valid = true;
	if (!contactData.firstName) {
		valid = false;
		contactErrors.firstName = 'First name is required';
	} else {
		contactErrors.firstName = '';
	}

	if (!validEmail(contactData.email)) {
		valid = false;
		contactErrors.email = 'Invalid email';
	} else {
		contactErrors.email = '';
	}

	if (contactData.message.trim() === '') {
		valid = false;
		contactErrors.message = 'Message is required';
	} else {
		contactErrors.message = '';
	}

	return valid;
};

export async function submitForm(contactData, contactErrors) {
	if (!validateForm(contactData, contactErrors)) {
		return;
	}

	const response = await fetch('/api/email', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(contactData)
	});

	if (response.ok) {
		alert('Email sent successfully');
	} else {
		response
			.json()
			.then((data) => {
				alert(data.message);
			})
			.catch(() => {
				alert('An error occurred');
			});
	}
}

export const members = [
	{
		name: 'Kris Medeiros',
		position: 'President',
		image: 'e-board/',
		linkedin: 'https://www.linkedin.com/in/kris-medeiros/'
	},
	{
		name: 'Jaqueline Jurado',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
	{
		name: '',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
	{
		name: '',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
	{
		name: '',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
	{
		name: '',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
	{
		name: '',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
	{
		name: '',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
	{
		name: '',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
	{
		name: '',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
	{
		name: '',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
	{
		name: '',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
	{
		name: '',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
	{
		name: '',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
	{
		name: '',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
	{
		name: '',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
	{
		name: '',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
	{
		name: '',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
	{
		name: '',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
	{
		name: '',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
	{
		name: '',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
	{
		name: '',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
	{
		name: '',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
	{
		name: '',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
	{
		name: '',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
	{
		name: '',
		position: '',
		image: 'e-board/',
		linkedin: ''
	},
];

