import type { PageServerLoad, Actions } from './$types';
import { fail } from '@sveltejs/kit';

// Mock Data
const mockTickets = [
	{
		id: 1,
		user_id: BigInt(1),
		title: 'SMS bildirimleri çalışmıyor',
		body: 'Müşterilere gönderdiğim SMS bildirimleri hiçbirine ulaşmıyor.',
		request_type: 'technical',
		status: 'in_progress',
		priority: 'high',
		created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
		updated_at: new Date()
	},
	{
		id: 2,
		user_id: BigInt(1),
		title: 'Abonelik paketi yükseltme talebi',
		body: 'Mevcut başlangıç paketimden profesyonel paketine geçiş yapmak istiyorum.',
		request_type: 'subscription',
		status: 'open',
		priority: 'medium',
		created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
		updated_at: new Date()
	}
];

export const load: PageServerLoad = async ({ parent }) => {
	const { user } = await parent();

	return {
		tickets: mockTickets
	};
};

export const actions: Actions = {
	createTicket: async ({ request }) => {
		return { success: true };
	}
};