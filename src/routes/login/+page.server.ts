import { redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	return {};
};

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const data = await request.formData();
		const role = data.get('role') as 'admin' | 'customer';

		// Mock login - accept any credentials
		if (role === 'admin') {
			cookies.set('session', JSON.stringify({ id: '1', role: 'admin', name: 'Ahmet Yönetici' }), {
				path: '/',
				httpOnly: true,
				sameSite: 'lax',
				secure: false,
				maxAge: 60 * 60 * 24 * 7
			});
			throw redirect(302, '/admin');
		} else {
			cookies.set('session', JSON.stringify({ id: '1', role: 'customer', name: 'Veysel Berber' }), {
				path: '/',
				httpOnly: true,
				sameSite: 'lax',
				secure: false,
				maxAge: 60 * 60 * 24 * 7
			});
			throw redirect(302, '/user');
		}
	}
};