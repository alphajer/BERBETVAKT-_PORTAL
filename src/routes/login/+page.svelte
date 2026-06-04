<script lang="ts">
	import { enhance } from '$app/forms';

	let { form } = $props();

	let selectedRole = $state<'admin' | 'customer'>('customer');
</script>

<svelte:head>
	<title>Giriş - BerberVakti</title>
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4">
	<div class="w-full max-w-md">
		<div class="text-center mb-8">
			<h1 class="text-4xl font-bold text-primary-400 mb-2">BerberVakti</h1>
			<p class="text-gray-400">Berber ve Kuaför Yönetim Sistemi</p>
		</div>

		<div class="bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-700">
			<div class="flex gap-4 mb-6">
				<button
					type="button"
					onclick={() => (selectedRole = 'customer')}
					class="flex-1 py-3 px-4 rounded-lg font-medium transition-all {selectedRole === 'customer'
						? 'bg-primary-600 text-white'
						: 'bg-gray-700 text-gray-300 hover:bg-gray-600'}"
				>
					Berber Girişi
				</button>
				<button
					type="button"
					onclick={() => (selectedRole = 'admin')}
					class="flex-1 py-3 px-4 rounded-lg font-medium transition-all {selectedRole === 'admin'
						? 'bg-primary-600 text-white'
						: 'bg-gray-700 text-gray-300 hover:bg-gray-600'}"
				>
					Admin Girişi
				</button>
			</div>

			{#if form?.message}
				<div class="mb-4 p-3 rounded-lg bg-red-500/20 border border-red-500/50 text-red-300 text-sm">
					{form.message}
				</div>
			{/if}

			<form method="POST" use:enhance class="space-y-4">
				<input type="hidden" name="role" value={selectedRole} />

				<div>
					<label for="tel_no" class="block text-sm font-medium text-gray-300 mb-2">
						Telefon Numarası
					</label>
					<input
						type="tel"
						id="tel_no"
						name="tel_no"
						required
						placeholder="05321234567"
						class="w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
					/>
				</div>

				<button
					type="submit"
					class="w-full py-3 px-4 rounded-lg bg-primary-600 hover:bg-primary-700 text-white font-medium transition-colors"
				>
					Giriş Yap
				</button>
			</form>

			<p class="mt-6 text-center text-sm text-gray-400">
				{selectedRole === 'admin'
					? 'Admin paneli için yönetici hesabınızla giriş yapın.'
					: 'Berber portalinize erişmek için telefon numaranızla giriş yapın.'}
			</p>
		</div>
	</div>
</div>