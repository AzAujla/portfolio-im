<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import { onMount } from 'svelte';
	import { context } from '$lib';

	let { children } = $props();

	let companies: Record<string, CompanyMenuitem> = $state({});

	onMount(async () => {
		fetch(`${context.api_url}/companies`)
			.then((response) => response.json())
			.then((data) => {
				companies = data.companies;
				console.log(companies);
			});
	});
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div
	class="drawer lg:drawer-open font-mono"
	data-theme={context.is_dark ? 'business' : 'corporate'}
>
	<input id="my-drawer-3" type="checkbox" class="drawer-toggle" />
	<div class="drawer-content">
		<div class="navbar bg-base-100 shadow-sm">
			<label for="my-drawer-3" class="btn drawer-button lg:hidden">
				<span class="icon-thick text-3xl"> menu </span>
			</label>
			<div class="btn btn-ghost text-xl">Investment Dashboard</div>

			<label class="swap swap-rotate ml-auto">
				<input type="checkbox" class="theme-controller opacity-0" bind:checked={context.is_dark} />

				<i class="swap-off text-2xl icon-thick">light_mode </i>
				<i class="swap-on text-2xl icon-thick">dark_mode </i>
			</label>
		</div>
		<div class="p-4">
			{@render children()}
		</div>
	</div>
	<div class="drawer-side">
		<label for="my-drawer-3" aria-label="close sidebar" class="drawer-overlay"></label>
		<ul class="menu min-h-full w-80 bg-base-200 p-4">
			<li><a href="/" class="text-lg font-semibold">Economy</a></li>
			<li><a href="/debt" class="text-lg font-semibold">Debt</a></li>
			<li><span class="text-lg font-semibold">Companies</span></li>
			{#if Object.keys(companies).length == 0}
				<li class="flex flex-row items-center justify-center gap-4">
					<span class="loading loading-bars loading-xl"></span>
					<span class="text-lg font-bold"> Loading Companies </span>
				</li>
			{:else}
				{#each Object.keys(companies) as c, i (i)}
					<li class="pl-5"><a href={`/company/${companies[c].ticker}`}>{companies[c].name}</a></li>
				{/each}
			{/if}
		</ul>
	</div>
</div>
