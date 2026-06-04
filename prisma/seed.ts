import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
	console.log('🌱 Seed başlatılıyor...');

	// Temizlik - önce mevcut verileri sil
	console.log('🗑️ Mevcut veriler temizleniyor...');
	await prisma.support_requests.deleteMany();
	await prisma.payments.deleteMany();
	await prisma.subscriptions.deleteMany();
	await prisma.plan_features.deleteMany();
	await prisma.users.deleteMany();
	await prisma.plans.deleteMany();
	await prisma.admins.deleteMany();
	console.log('✅ Temizlik tamamlandı');

	// Plans
	const plans = await prisma.plans.createMany({
		data: [
			{
				name: 'Başlangıç',
				slug: 'baslangic',
				description: 'Küçük berberler için temel paket',
				price_monthly: 149.99,
				price_yearly: 1499.99
			},
			{
				name: 'Profesyonel',
				slug: 'profesyonel',
				description: 'Orta ölçekli salonlar için gelişmiş paket',
				price_monthly: 299.99,
				price_yearly: 2999.99
			},
			{
				name: 'Kurumsal',
				slug: 'kurumsal',
				description: 'Büyük salonlar ve zincirler için tam paket',
				price_monthly: 599.99,
				price_yearly: 5999.99
			}
		]
	});
	console.log(`✅ ${plans.count} plan oluşturuldu`);

	// Plan Features
	const allPlans = await prisma.plans.findMany();
	for (const plan of allPlans) {
		await prisma.plan_features.createMany({
			data: [
				{ plan_id: plan.id, feature_key: 'musteri_sayisi', feature_value: '100', feature_label: 'Müşteri Limiti', sort_order: 1 },
				{ plan_id: plan.id, feature_key: 'randevu_yonetimi', feature_value: 'true', feature_label: 'Randevu Yönetimi', sort_order: 2 },
				{ plan_id: plan.id, feature_key: 'sms_bildirim', feature_value: plan.slug === 'baslangic' ? 'false' : 'true', feature_label: 'SMS Bildirimleri', sort_order: 3 },
				{ plan_id: plan.id, feature_key: 'covid_takibi', feature_value: 'true', feature_label: 'COVID-19 Takibi', sort_order: 4 },
				{ plan_id: plan.id, feature_key: 'ozel_slug', feature_value: plan.slug === 'baslangic' ? 'false' : 'true', feature_label: 'Özel Slug Kodu', sort_order: 5 }
			]
		});
	}
	console.log('✅ Plan özellikleri oluşturuldu');

	// Admins
	const admin = await prisma.admins.create({
		data: {
			name: 'Ahmet Yönetici',
			tel_no: '05321234567'
		}
	});
	console.log(`✅ Admin oluşturuldu: ${admin.name}`);

	// Users (Berberler)
	const users = await prisma.users.createMany({
		data: [
			{
				name: 'Veysel Berber',
				tel_no: '05332211233',
				slug_code: 'veyselb',
				url: 'https://veyselb.berbervakti.com',
				is_active: true
			},
			{
				name: 'Kâmil Kuaför',
				tel_no: '05343344555',
				slug_code: 'kamilk',
				url: 'https://kamilk.berbervakti.com',
				is_active: true
			},
			{
				name: 'Hakan Güzellik Salonu',
				tel_no: '05354477688',
				slug_code: 'hakans',
				url: 'https://hakans.berbervakti.com',
				is_active: true
			},
			{
				name: 'Deneme Berber',
				tel_no: '05365500991',
				slug_code: 'deneme',
				url: 'https://deneme.berbervakti.com',
				is_active: false
			}
		]
	});
	console.log(`✅ ${users.count} kullanıcı oluşturuldu`);

	// Get created users for subscriptions
	const allUsers = await prisma.users.findMany();
	const basicPlan = allPlans.find((p) => p.slug === 'baslangic')!;
	const proPlan = allPlans.find((p) => p.slug === 'profesyonel')!;
	const corpPlan = allPlans.find((p) => p.slug === 'kurumsal')!;

	// Subscriptions
	const now = new Date();
	const subscriptions = await prisma.subscriptions.createMany({
		data: [
			{
				user_id: allUsers[0].id,
				plan_id: proPlan.id,
				status: 'active',
				billing_period: 'yearly',
				price_paid: 2999.99,
				started_at: new Date(now.getFullYear(), 0, 1),
				expires_at: new Date(now.getFullYear() + 1, 0, 1)
			},
			{
				user_id: allUsers[1].id,
				plan_id: basicPlan.id,
				status: 'active',
				billing_period: 'monthly',
				price_paid: 149.99,
				started_at: new Date(now.getFullYear(), now.getMonth() - 1, 1),
				expires_at: new Date(now.getFullYear(), now.getMonth() + 1, 1)
			},
			{
				user_id: allUsers[2].id,
				plan_id: corpPlan.id,
				status: 'trial',
				billing_period: 'yearly',
				price_paid: 0,
				started_at: new Date(),
				expires_at: new Date(now.getFullYear(), now.getMonth() + 1, now.getDate())
			},
			{
				user_id: allUsers[3].id,
				plan_id: basicPlan.id,
				status: 'expired',
				billing_period: 'monthly',
				price_paid: 149.99,
				started_at: new Date(now.getFullYear(), now.getMonth() - 3, 1),
				expires_at: new Date(now.getFullYear(), now.getMonth() - 2, 1),
				cancelled_at: new Date(now.getFullYear(), now.getMonth() - 2, 1)
			}
		]
	});
	console.log(`✅ ${subscriptions.count} abonelik oluşturuldu`);

	// Get subscriptions for payments
	const allSubs = await prisma.subscriptions.findMany();

	// Payments
	await prisma.payments.createMany({
		data: [
			{
				user_id: allUsers[0].id,
				subscription_id: allSubs[0].id,
				amount: 2999.99,
				payment_type: 'online',
				payment_status: 'completed',
				payment_method: 'iyzico',
				card_last_four: '1234',
				billing_period: 'yearly',
				period_start: new Date(now.getFullYear(), 0, 1),
				period_end: new Date(now.getFullYear() + 1, 0, 1),
				iyzico_conversation_id: 'conv_001',
				iyzico_transaction_id: 'txn_001'
			},
			{
				user_id: allUsers[1].id,
				subscription_id: allSubs[1].id,
				amount: 149.99,
				payment_type: 'cash',
				payment_status: 'completed',
				payment_method: 'cash',
				received_by: 'Ahmet Yönetici',
				billing_period: 'monthly',
				period_start: new Date(now.getFullYear(), now.getMonth() - 1, 1),
				period_end: new Date(now.getFullYear(), now.getMonth() + 1, 1),
				notes: 'Nakit ödeme'
			},
			{
				user_id: allUsers[0].id,
				subscription_id: allSubs[0].id,
				amount: 149.99,
				payment_type: 'cash',
				payment_status: 'completed',
				payment_method: 'cash',
				received_by: 'Ahmet Yönetici',
				billing_period: 'monthly',
				period_start: new Date(now.getFullYear(), now.getMonth() - 1, 1),
				period_end: new Date(now.getFullYear(), now.getMonth() + 1, 1),
				notes: 'Aylık ek ödeme'
			},
			{
				user_id: allUsers[2].id,
				subscription_id: allSubs[2].id,
				amount: 0,
				payment_type: 'online',
				payment_status: 'pending',
				billing_period: 'yearly',
				notes: 'Trial - henüz ödeme yok'
			}
		]
	});
	console.log('✅ Ödemeler oluşturuldu');

	// Support Requests
	await prisma.support_requests.createMany({
		data: [
			{
				user_id: allUsers[0].id,
				title: 'SMS bildirimleri çalışmıyor',
				body: 'Müşterilere gönderdiğim SMS bildirimleri hiçbirine ulaşmıyor.',
				request_type: 'technical',
				status: 'in_progress',
				priority: 'high'
			},
			{
				user_id: allUsers[1].id,
				title: 'Abonelik paketi yükseltme talebi',
				body: 'Mevcut başlangıç paketimden profesyonel paketine geçiş yapmak istiyorum.',
				request_type: 'subscription',
				status: 'open',
				priority: 'medium'
			},
			{
				user_id: allUsers[2].id,
				title: 'Ödeme makbuzu alma',
				body: 'Trial süresinin sonunda fatura kesilecek mi? Makbuz nasıl alabilirim?',
				request_type: 'payment',
				status: 'resolved',
				priority: 'low'
			},
			{
				user_id: allUsers[0].id,
				title: 'Yeni özellik talebi',
				body: 'Müşterilerin randevularını online iptal edebilmesini istiyorum.',
				request_type: 'other',
				status: 'closed',
				priority: 'low'
			}
		]
	});
	console.log('✅ Destek talepleri oluşturuldu');

	console.log('🎉 Seed tamamlandı!');
}

main()
	.catch((e) => {
		console.error('❌ Seed hatası:', e);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});