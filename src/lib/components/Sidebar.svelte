<script lang="ts">
	import { page } from '$app/stores';

	const { role }: { role: 'admin' | 'customer' } = $props();

	const adminLinks = [
		{ href: '/admin', label: 'Dashboard', icon: '📊' },
		{ href: '/admin/customers', label: 'Müşteriler', icon: '👥' },
		{ href: '/admin/tickets', label: 'Destek Talepleri', icon: '🎫' }
	];

	const userLinks = [
		{ href: '/user', label: 'Ana Sayfa', icon: '🏠' },
		{ href: '/user/profile', label: 'Profil', icon: '👤' },
		{ href: '/user/payment', label: 'Ödemeler', icon: '💳' },
		{ href: '/user/tickets', label: 'Destek Talepleri', icon: '🎫' }
	];

	const links = role === 'admin' ? adminLinks : userLinks;
</script>

<aside class="w-64 min-h-screen bg-gray-900 text-white flex flex-col">
	<div class="p-6 border-b border-gray-800">
		<h1 class="text-xl font-bold text-primary-400">BerberVakti</h1>
		<p class="text-xs text-gray-400 mt-1">{role === 'admin' ? 'Admin Panel' : 'Berber Portal'}</p>
	</div>

	<nav class="flex-1 p-4">
		<ul class="space-y-2">
			{#each links as link}
				{@const isActive = $page.url.pathname === link.href || (link.href !== '/admin' && link.href !== '/user' && $page.url.pathname.startsWith(link.href))}
				<li>
					<a
						href={link.href}
						class="flex items-center gap-3 px-4 py-3 rounded-lg transition-colors {isActive
							? 'bg-primary-600 text-white'
							: 'text-gray-300 hover:bg-gray-800 hover:text-white'}"
					>
						<span class="text-lg">{link.icon}</span>
						<span>{link.label}</span>
					</a>
				</li>
			{/each}
		</ul>
	</nav>

	<div class="p-4 border-t border-gray-800">
		<a
			href="/login"
			class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
		>
			<span class="text-lg">🚪</span>
			<span>Çıkış Yap</span>
		</a>
	</div>
</aside>