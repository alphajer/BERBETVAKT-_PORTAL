<script lang="ts">
	import { goto } from '$app/navigation';
	import { browser } from '$app/environment';

	if (browser) {
		goto('/login');
	}
</script>

<div class="min-h-screen flex items-center justify-center bg-gray-100">
	<p class="text-gray-500">Yönlendiriliyor...</p>
</div>