import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ cookies }) => {
	const session = cookies.get('session');

	if (!session) {
		throw redirect(302, '/login');
	}

	const user = JSON.parse(session);

	if (user.role !== 'customer') {
		throw redirect(302, '/login');
	}

	return { user };
};