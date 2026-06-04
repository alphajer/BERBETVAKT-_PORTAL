// Mock Prisma Client - Database connection disabled for mock mode
// To re-enable, uncomment below and install @prisma/client

export const prisma = {
	admins: {
		findMany: async () => [],
		findFirst: async () => null,
		create: async () => ({}),
		update: async () => ({}),
		delete: async () => ({})
	},
	users: {
		findMany: async () => [],
		findUnique: async () => null,
		findFirst: async () => null,
		create: async () => ({}),
		createMany: async () => ({ count: 0 }),
		update: async () => ({}),
		delete: async () => ({})
	},
	plans: {
		findMany: async () => [],
		findUnique: async () => null,
		create: async () => ({}),
		createMany: async () => ({ count: 0 })
	},
	subscriptions: {
		findMany: async () => [],
		findFirst: async () => null,
		create: async () => ({}),
		createMany: async () => ({ count: 0 }),
		update: async () => ({}),
		count: async () => 0
	},
	payments: {
		findMany: async () => [],
		create: async () => ({}),
		createMany: async () => ({ count: 0 }),
		aggregate: async () => ({ _sum: { amount: 0 } }),
		count: async () => 0
	},
	plan_features: {
		findMany: async () => [],
		createMany: async () => ({ count: 0 })
	},
	support_requests: {
		findMany: async () => [],
		create: async () => ({}),
		createMany: async () => ({ count: 0 }),
		update: async () => ({}),
		deleteMany: async () => ({ count: 0 }),
		count: async () => 0
	},
	$connect: async () => {},
	$disconnect: async () => {}
};