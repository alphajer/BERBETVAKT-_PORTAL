import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ cookies }) => {
	const session = cookies.get('session');

	if (session) {
		const user = JSON.parse(session);
		if (user.role === 'admin') {
			throw redirect(302, '/admin');
		} else {
			throw redirect(302, '/user');
		}
	}

	throw redirect(302, '/login');
};