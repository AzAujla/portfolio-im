<script lang="ts">
	import { onMount } from 'svelte';
	import { context } from '$lib';

	interface Change {
		absolute: number;
		percent: number;
	}

	interface DebtResponse {
		ticker: string;
		name: string;
		type: string;
		category: string;
		currency: string;
		price: number;
		change: {
			'1d': Change | null;
			'1w': Change | null;
			'1m': Change | null;
			'3m': Change | null;
			'6m': Change | null;
		};
		history: HistoryItem[];
	}

	interface HistoryItem {
		date: string;
		open: number;
		high: number;
		low: number;
		close: number;
		volume: number;
	}

	let data: DebtResponse | null = $state(null);
	let loading = $state(true);
	let error = $state(false);

	async function getDebtData() {
		loading = true;
		error = false;

		try {
			const response = await fetch(`${context.api_url}/debt`);

			if (!response.ok) {
				throw new Error(`HTTP ${response.status}`);
			}

			data = await response.json();
		} catch (err) {
			console.error('Failed to fetch debt data:', err);
			error = true;
		} finally {
			loading = false;
		}
	}

	onMount(() => {
		getDebtData();
	});

	function formatPrice(value: number) {
		return value.toLocaleString('en-IN', {
			minimumFractionDigits: 2,
			maximumFractionDigits: 2
		});
	}

	function formatChange(change: Change | null) {
		if (!change) return '—';

		return `${change.percent >= 0 ? '+' : ''}${change.percent.toFixed(2)}%`;
	}

	function formatAbsoluteChange(change: Change | null) {
		if (!change) return '—';

		return `${change.absolute >= 0 ? '+' : ''}${change.absolute.toFixed(2)}`;
	}

	function changeClass(change: Change | null) {
		if (!change) return 'text-base-content';

		return change.percent > 0
			? 'text-success'
			: change.percent < 0
				? 'text-error'
				: 'text-base-content';
	}
</script>

<div class="my-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
	{#if loading}
		<span class="loading loading-bars loading-lg mx-2"></span>
		<span class="text-xl font-semibold">Loading Debt Instrument</span>
	{:else if data}
		<h1 class="text-2xl font-semibold">{data.name}</h1>
		<span class="text-xl font-semibold">{data.ticker}</span>
	{:else}
		<h1 class="text-2xl font-semibold">Debt Instrument</h1>
	{/if}
</div>

{#if loading}
	<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
		{#each Array(3) as _}
			<div class="stats bg-base-100 shadow-sm">
				<div class="stat">
					<span class="loading loading-bars loading-lg"></span>
				</div>
			</div>
		{/each}
	</div>

	<div class="my-6 card bg-base-100 shadow-sm">
		<div class="card-body">
			<span class="loading loading-bars loading-lg"></span>
		</div>
	</div>
{:else if error}
	<div class="alert alert-error">
		<i class="icon-thick">error</i>
		<span>Unable to load debt instrument data.</span>
		<button class="btn btn-sm" onclick={getDebtData}>Retry</button>
	</div>
{:else if data}
	<!-- Instrument overview -->
	<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
		<div class="stats bg-base-100 shadow-sm">
			<div class="stat">
				<div class="stat-figure text-secondary">
					<i class="icon-thick text-2xl">account_balance</i>
				</div>

				<div class="stat-title">Current Price</div>

				<div class="stat-value text-3xl">
					₹{formatPrice(data.price)}
				</div>

				<div class="stat-desc">
					{data.type}
				</div>
			</div>
		</div>

		<div class="stats bg-base-100 shadow-sm">
			<div class="stat">
				<div class="stat-figure text-secondary">
					<i class="icon-thick text-2xl">category</i>
				</div>

				<div class="stat-title">Category</div>

				<div class="stat-value text-2xl">
					{data.category}
				</div>

				<div class="stat-desc">
					{data.currency}
				</div>
			</div>
		</div>

		<div class="stats bg-base-100 shadow-sm">
			<div class="stat">
				<div class="stat-figure text-secondary">
					<i class="icon-thick text-2xl">show_chart</i>
				</div>

				<div class="stat-title">1D Change</div>

				<div class={`stat-value text-3xl ${changeClass(data.change['1d'])}`}>
					{formatChange(data.change['1d'])}
				</div>

				<div class="stat-desc">
					{formatAbsoluteChange(data.change['1d'])} INR
				</div>
			</div>
		</div>
	</div>

	<!-- Performance -->
	<h2 class="my-6 text-xl font-semibold">Performance</h2>

	<div class="stats stats-vertical w-full bg-base-100 shadow-sm sm:stats-horizontal">
		<div class="stat">
			<div class="stat-title">1 Day</div>

			<div class={`stat-value ${changeClass(data.change['1d'])}`}>
				{formatChange(data.change['1d'])}
			</div>

			<div class="stat-desc">
				{formatAbsoluteChange(data.change['1d'])}
			</div>
		</div>

		<div class="stat">
			<div class="stat-title">1 Week</div>

			<div class={`stat-value ${changeClass(data.change['1w'])}`}>
				{formatChange(data.change['1w'])}
			</div>

			<div class="stat-desc">
				{formatAbsoluteChange(data.change['1w'])}
			</div>
		</div>

		<div class="stat">
			<div class="stat-title">1 Month</div>

			<div class={`stat-value ${changeClass(data.change['1m'])}`}>
				{formatChange(data.change['1m'])}
			</div>

			<div class="stat-desc">
				{formatAbsoluteChange(data.change['1m'])}
			</div>
		</div>

		<div class="stat">
			<div class="stat-title">3 Months</div>

			<div class={`stat-value ${changeClass(data.change['3m'])}`}>
				{formatChange(data.change['3m'])}
			</div>

			<div class="stat-desc">
				{formatAbsoluteChange(data.change['3m'])}
			</div>
		</div>

		<div class="stat">
			<div class="stat-title">6 Months</div>

			<div class={`stat-value ${changeClass(data.change['6m'])}`}>
				{formatChange(data.change['6m'])}
			</div>

			<div class="stat-desc">
				{formatAbsoluteChange(data.change['6m'])}
			</div>
		</div>
	</div>

	<!-- Price information -->
	<h2 class="my-6 text-xl font-semibold">Market Information</h2>

	<div class="grid grid-cols-1 gap-4 md:grid-cols-2">
		<div class="card bg-base-100 shadow-sm">
			<div class="card-body">
				<h2 class="card-title">Instrument</h2>

				<div class="mt-2 grid grid-cols-2 gap-4">
					<div>
						<div class="text-sm text-base-content/60">Name</div>
						<div class="font-semibold">{data.name}</div>
					</div>

					<div>
						<div class="text-sm text-base-content/60">Ticker</div>
						<div class="font-semibold">{data.ticker}</div>
					</div>

					<div>
						<div class="text-sm text-base-content/60">Type</div>
						<div class="font-semibold">{data.type}</div>
					</div>

					<div>
						<div class="text-sm text-base-content/60">Category</div>
						<div class="font-semibold">{data.category}</div>
					</div>
				</div>
			</div>
		</div>

		<div class="card bg-base-100 shadow-sm">
			<div class="card-body">
				<h2 class="card-title">Price Range</h2>

				{#if data.history.length > 0}
					{@const highest = Math.max(...data.history.map((x) => x.high))}
					{@const lowest = Math.min(...data.history.map((x) => x.low))}

					<div class="mt-4">
						<div class="flex items-center justify-between">
							<span class="text-sm text-base-content/60">1Y Low</span>
							<span class="font-semibold">
								₹{formatPrice(lowest)}
							</span>
						</div>

						<progress
							class="progress progress-primary my-3 w-full"
							value={data.price - lowest}
							max={highest - lowest}
						></progress>

						<div class="flex items-center justify-between">
							<span class="text-sm text-base-content/60">1Y High</span>
							<span class="font-semibold">
								₹{formatPrice(highest)}
							</span>
						</div>
					</div>
				{:else}
					<span class="loading loading-bars loading-lg"></span>
				{/if}
			</div>
		</div>
	</div>

	<!-- Historical data -->
	<h2 class="my-6 text-xl font-semibold">Historical Price</h2>

	<div class="card bg-base-100 shadow-sm">
		<div class="card-body">
			{#if data.history.length > 0}
				<div class="overflow-x-auto">
					<table class="table table-sm">
						<thead>
							<tr>
								<th>Date</th>
								<th>Open</th>
								<th>High</th>
								<th>Low</th>
								<th>Close</th>
								<th>Volume</th>
							</tr>
						</thead>

						<tbody>
							{#each data.history.slice(-30).reverse() as item}
								<tr class="hover">
									<td>{item.date}</td>
									<td>₹{formatPrice(item.open)}</td>
									<td>₹{formatPrice(item.high)}</td>
									<td>₹{formatPrice(item.low)}</td>
									<td class="font-semibold">
										₹{formatPrice(item.close)}
									</td>
									<td>
										{item.volume.toLocaleString('en-IN')}
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			{:else}
				<div class="flex justify-center py-8">
					<span class="text-base-content/60"> No historical data available. </span>
				</div>
			{/if}
		</div>
	</div>
{/if}
