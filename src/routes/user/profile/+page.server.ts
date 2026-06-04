import type { PageServerLoad } from './$types';

// Mock Data
const mockUser = {
	id: '1',
	name: 'Veysel Berber',
	tel_no: '05332211233',
	slug_code: 'veyselb',
	url: 'https://veyselb.berbervakti.com',
	is_active: true,
	created_at: new Date(),
	updated_at: new Date()
};

export const load: PageServerLoad = async ({ parent }) => {
	const { user } = await parent();

	return {
		user: mockUser
	};
};