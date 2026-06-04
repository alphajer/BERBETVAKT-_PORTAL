<script lang="ts">
	import Navbar from '$lib/components/Navbar.svelte';
	import { enhance } from '$app/forms';

	let { data } = $props();

	let selectedUser = $state<typeof data.users[0] | null>(null);
	let showNewUserModal = $state(false);
	let showNewSubscriptionModal = $state(false);
	let showPaymentModal = $state(false);
</script>

<Navbar title="Müşteriler" />

<div class="p-6">
	<div class="mb-6 flex justify-between items-center">
		<p class="text-gray-500">Tüm müşterileri ve aboneliklerini yönetin</p>
		<button
			onclick={() => (showNewUserModal = true)}
			class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center gap-2"
		>
			<span>+</span> Yeni Müşteri Ekle
		</button>
	</div>

	<div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
		<table class="w-full">
			<thead class="bg-gray-50">
				<tr>
					<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Müşteri</th>
					<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Slug / URL</th>
					<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Abonelik</th>
					<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Durum</th>
					<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bitiş Tarihi</th>
					<th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">İşlemler</th>
				</tr>
			</thead>
			<tbody class="divide-y divide-gray-200">
				{#each data.users as user}
					{@const sub = data.subscriptions.find((s) => s.user_id === user.id)}
					{@const plan = sub ? data.plans.find((p) => p.id === sub.plan_id) : null}
					<tr class="hover:bg-gray-50">
						<td class="px-6 py-4">
							<div class="flex items-center">
								<div class="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
									<span class="text-primary-600 font-medium">{user.name.charAt(0)}</span>
								</div>
								<div class="ml-4">
									<p class="font-medium text-gray-800">{user.name}</p>
									<p class="text-sm text-gray-500">{user.tel_no}</p>
								</div>
							</div>
						</td>
						<td class="px-6 py-4">
							<p class="text-sm font-mono text-gray-800">{user.slug_code || '-'}</p>
							<p class="text-xs text-gray-500 truncate max-w-[200px]">{user.url || '-'}</p>
						</td>
						<td class="px-6 py-4">
							<p class="text-sm font-medium text-gray-800">{plan?.name || 'Yok'}</p>
							<p class="text-xs text-gray-500">{sub?.billing_period || '-'}</p>
						</td>
						<td class="px-6 py-4">
							<span
								class="px-2 py-1 text-xs font-medium rounded-full {user.is_active
									? 'bg-green-100 text-green-700'
									: 'bg-red-100 text-red-700'}"
							>
								{user.is_active ? 'Aktif' : 'Pasif'}
							</span>
							{#if sub}
								<span
									class="ml-1 px-2 py-1 text-xs font-medium rounded-full {sub.status === 'active'
										? 'bg-blue-100 text-blue-700'
										: sub.status === 'trial'
											? 'bg-purple-100 text-purple-700'
											: sub.status === 'expired'
												? 'bg-red-100 text-red-700'
												: 'bg-gray-100 text-gray-700'}"
								>
									{sub.status}
								</span>
							{/if}
						</td>
						<td class="px-6 py-4 text-sm text-gray-500">
							{sub?.expires_at ? new Date(sub.expires_at).toLocaleDateString('tr-TR') : '-'}
						</td>
						<td class="px-6 py-4 text-right">
							<button
								onclick={() => {
									selectedUser = user;
									showNewSubscriptionModal = true;
								}}
								class="text-primary-600 hover:text-primary-800 text-sm font-medium"
							>
								Abonelik Ekle
							</button>
							<button
								onclick={() => {
									selectedUser = user;
									showPaymentModal = true;
								}}
								class="ml-3 text-green-600 hover:text-green-800 text-sm font-medium"
							>
								Ödeme Ekle
							</button>
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</div>

{#if showNewUserModal}
	<div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
		<div class="bg-white rounded-xl p-6 w-full max-w-md">
			<h3 class="text-lg font-semibold text-gray-800 mb-4">Yeni Müşteri Ekle</h3>
			<form method="POST" action="?/createUser" use:enhance>
				<div class="space-y-4">
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Ad *</label>
						<input type="text" name="name" required placeholder="Berber Adı" class="w-full px-3 py-2 border border-gray-300 rounded-lg" />
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Telefon Numarası *</label>
						<input type="tel" name="tel_no" required placeholder="05321234567" class="w-full px-3 py-2 border border-gray-300 rounded-lg" />
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Slug Kodu</label>
						<input type="text" name="slug_code" placeholder="berberim" class="w-full px-3 py-2 border border-gray-300 rounded-lg" />
						<p class="text-xs text-gray-500 mt-1">Site adresiniz: berbervakti.com/{'<slug>'}</p>
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Site URL</label>
						<input type="url" name="url" placeholder="https://berberim.com" class="w-full px-3 py-2 border border-gray-300 rounded-lg" />
					</div>
				</div>
				<div class="flex justify-end gap-3 mt-6">
					<button type="button" onclick={() => (showNewUserModal = false)} class="px-4 py-2 text-gray-600 hover:text-gray-800">
						İptal
					</button>
					<button type="submit" class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
						Ekle
					</button>
				</div>
			</form>
		</div>
	</div>
{/if}

{#if showNewSubscriptionModal && selectedUser}
	<div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
		<div class="bg-white rounded-xl p-6 w-full max-w-md">
			<h3 class="text-lg font-semibold text-gray-800 mb-4">Yeni Abonelik - {selectedUser.name}</h3>
			<form method="POST" action="?/createSubscription" use:enhance>
				<input type="hidden" name="user_id" value={selectedUser.id} />
				<div class="space-y-4">
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Plan</label>
						<select name="plan_id" class="w-full px-3 py-2 border border-gray-300 rounded-lg">
							{#each data.plans as plan}
								<option value={plan.id}>{plan.name} - {plan.price_monthly}₺/ay</option>
							{/each}
						</select>
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Billing Period</label>
						<select name="billing_period" class="w-full px-3 py-2 border border-gray-300 rounded-lg">
							<option value="monthly">Aylık</option>
							<option value="yearly">Yıllık</option>
						</select>
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Başlangıç Tarihi</label>
						<input type="date" name="started_at" class="w-full px-3 py-2 border border-gray-300 rounded-lg" />
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Ödeme Türü</label>
						<select name="payment_type" class="w-full px-3 py-2 border border-gray-300 rounded-lg">
							<option value="">Ödeme yok (sonra eklenecek)</option>
							<option value="online">Online (iyzico)</option>
							<option value="cash">Elden (Nakit)</option>
						</select>
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Alan Kişi (Elden için)</label>
						<input type="text" name="received_by" placeholder="Admin adı" class="w-full px-3 py-2 border border-gray-300 rounded-lg" />
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Not</label>
						<textarea name="notes" rows="2" placeholder="Opsiyonel not..." class="w-full px-3 py-2 border border-gray-300 rounded-lg"></textarea>
					</div>
				</div>
				<div class="flex justify-end gap-3 mt-6">
					<button type="button" onclick={() => (showNewSubscriptionModal = false)} class="px-4 py-2 text-gray-600 hover:text-gray-800">
						İptal
					</button>
					<button type="submit" class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
						Oluştur
					</button>
				</div>
			</form>
		</div>
	</div>
{/if}

{#if showPaymentModal && selectedUser}
	<div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
		<div class="bg-white rounded-xl p-6 w-full max-w-md">
			<h3 class="text-lg font-semibold text-gray-800 mb-4">Yeni Ödeme - {selectedUser.name}</h3>
			<form method="POST" action="?/createPayment" use:enhance>
				<input type="hidden" name="user_id" value={selectedUser.id} />
				{@const userSub = data.subscriptions.find((s) => s.user_id === selectedUser.id)}
				{#if userSub}
					<input type="hidden" name="subscription_id" value={userSub.id} />
				{/if}
				<div class="space-y-4">
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Ödeme Türü</label>
						<select name="payment_type" class="w-full px-3 py-2 border border-gray-300 rounded-lg">
							<option value="online">Online (iyzico)</option>
							<option value="cash">Elden (Nakit)</option>
						</select>
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Tutar</label>
						<input type="number" step="0.01" name="amount" class="w-full px-3 py-2 border border-gray-300 rounded-lg" />
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Alan Kişi (Elden için)</label>
						<input type="text" name="received_by" class="w-full px-3 py-2 border border-gray-300 rounded-lg" />
					</div>
					<div>
						<label class="block text-sm font-medium text-gray-700 mb-1">Not</label>
						<textarea name="notes" rows="2" class="w-full px-3 py-2 border border-gray-300 rounded-lg"></textarea>
					</div>
				</div>
				<div class="flex justify-end gap-3 mt-6">
					<button type="button" onclick={() => (showPaymentModal = false)} class="px-4 py-2 text-gray-600 hover:text-gray-800">
						İptal
					</button>
					<button type="submit" class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
						Kaydet
					</button>
				</div>
			</form>
		</div>
	</div>
{/if}