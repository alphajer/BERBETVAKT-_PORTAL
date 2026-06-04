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

const mockPlan = {
	id: 2,
	name: 'Profesyonel',
	slug: 'profesyonel',
	price_monthly: 299.99,
	price_yearly: 2999.99
};

const mockSubscription = {
	id: BigInt(1),
	user_id: BigInt(1),
	plan_id: 2,
	status: 'active',
	billing_period: 'yearly',
	price_paid: 2999.99,
	started_at: new Date(),
	expires_at: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
};

const mockPlanFeatures = [
	{ feature_key: 'musteri_sayisi', feature_value: '500', feature_label: 'Müşteri Limiti' },
	{ feature_key: 'randevu_yonetimi', feature_value: 'true', feature_label: 'Randevu Yönetimi' },
	{ feature_key: 'sms_bildirim', feature_value: 'true', feature_label: 'SMS Bildirimleri' },
	{ feature_key: 'covid_takibi', feature_value: 'true', feature_label: 'COVID-19 Takibi' },
	{ feature_key: 'ozel_slug', feature_value: 'true', feature_label: 'Özel Slug Kodu' }
];

export const load: PageServerLoad = async ({ parent }) => {
	const { user } = await parent();

	return {
		subscription: mockSubscription,
		plan: mockPlan,
		planFeatures: mockPlanFeatures
	};
};