<script lang="ts">
	const { title }: { title: string } = $props();
</script>

<header class="bg-white shadow-sm border-b border-gray-200">
	<div class="px-6 py-4">
		<h2 class="text-xl font-semibold text-gray-800">{title}</h2>
	</div>
</header>