<script lang="ts">
	import Sidebar from '$lib/components/Sidebar.svelte';

	let { children } = $props();
</script>

<div class="flex min-h-screen bg-gray-100">
	<Sidebar role="customer" />
	<main class="flex-1">
		{@render children()}
	</main>
</div>