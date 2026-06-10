// @ts-nocheck
import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load = async ({ locals }: Parameters<PageServerLoad>[0]) => {
	if (locals.user) {
		if (locals.user.role === 'admin') {
			throw redirect(302, '/admin');
		} else {
			throw redirect(302, '/user');
		}
	}

	throw redirect(302, '/login');
};