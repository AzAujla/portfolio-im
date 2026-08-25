<script lang="ts">
	import { onMount } from 'svelte';
	import { context } from '$lib';

	interface MarketChange {
		'1d': number | null;
		'1w': number | null;
		'1m': number | null;
		'3m': number | null;
		'6m': number | null;
		ytd: number | null;
		'1y': number | null;
	}

	interface MarketMetric {
		value: number;
		change: MarketChange;
		'52WeekHigh': number;
		drawdownFrom52WeekHigh: number;
	}

	interface EconomyResponse {
		nifty50: MarketMetric | null;
		indiaVix: MarketMetric | null;
		usdInr: MarketMetric | null;
		crudeOil: MarketMetric | null;
		gold: MarketMetric | null;
		copper: MarketMetric | null;
		us10y: MarketMetric | null;
		sp500: MarketMetric | null;
		nasdaq: MarketMetric | null;
		dowJones: MarketMetric | null;
		bitcoin: MarketMetric | null;
	}

	let data: EconomyResponse | null = $state(null);

	async function getEconomyData() {
		try {
			const response = await fetch(`${context.api_url}/economy`);

			if (!response.ok) {
				throw new Error(`HTTP ${response.status}`);
			}

			data = await response.json();
		} catch (error) {
			console.error('Failed to fetch economy data:', error);
		}
	}

	onMount(() => {
		getEconomyData();
	});

	function formatNumber(value: number | undefined, decimals = 2) {
		if (value == null) return '—';

		return value.toLocaleString('en-IN', {
			minimumFractionDigits: decimals,
			maximumFractionDigits: decimals
		});
	}

	function formatPercent(value: number | null | undefined) {
		if (value == null) return '—';

		return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
	}

	function changeClass(value: number | null | undefined) {
		if (value == null) return 'text-base-content';

		return value > 0 ? 'text-success' : value < 0 ? 'text-error' : 'text-base-content';
	}
</script>

<div class="my-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
	{#if data}
		<h1 class="text-2xl font-semibold">Economy</h1>
		<span class="text-xl font-semibold">Market Overview</span>
	{:else}
		<span class="loading loading-bars loading-lg mx-2"></span>
		<span class="text-xl font-semibold">Loading Economic Data</span>
	{/if}
</div>

{#if data}
	<!-- Indian Market -->
	<h2 class="my-6 text-xl font-semibold">Indian Market</h2>

	<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
		{#if data.nifty50}
			<div class="stats bg-base-100 shadow-sm">
				<div class="stat">
					<div class="stat-figure text-secondary">
						<i class="icon-thick text-2xl">show_chart</i>
					</div>

					<div class="stat-title">NIFTY 50</div>
					<div class="stat-value text-3xl">
						{formatNumber(data.nifty50.value)}
					</div>

					<div class="stat-desc">
						<span class={changeClass(data.nifty50.change['1d'])}>
							{formatPercent(data.nifty50.change['1d'])}
						</span>
						<span class="ml-1">today</span>
					</div>
				</div>
			</div>
		{:else}
			<div class="card bg-base-100 shadow-sm">
				<div class="card-body">
					<span class="loading loading-bars loading-lg"></span>
				</div>
			</div>
		{/if}

		{#if data.indiaVix}
			<div class="stats bg-base-100 shadow-sm">
				<div class="stat">
					<div class="stat-figure text-secondary">
						<i class="icon-thick text-2xl">speed</i>
					</div>

					<div class="stat-title">India VIX</div>
					<div class="stat-value text-3xl">
						{formatNumber(data.indiaVix.value)}
					</div>

					<div class="stat-desc">
						<span class={changeClass(-data.indiaVix.change['1d']!)}>
							{formatPercent(data.indiaVix.change['1d'])}
						</span>
						<span class="ml-1">today</span>
					</div>
				</div>
			</div>
		{:else}
			<div class="card bg-base-100 shadow-sm">
				<div class="card-body">
					<span class="loading loading-bars loading-lg"></span>
				</div>
			</div>
		{/if}

		{#if data.usdInr}
			<div class="stats bg-base-100 shadow-sm">
				<div class="stat">
					<div class="stat-figure text-secondary">
						<i class="icon-thick text-2xl">currency_exchange</i>
					</div>

					<div class="stat-title">USD / INR</div>
					<div class="stat-value text-3xl">
						₹{formatNumber(data.usdInr.value)}
					</div>

					<div class="stat-desc">
						<span class={changeClass(-data.usdInr.change['1d']!)}>
							{formatPercent(data.usdInr.change['1d'])}
						</span>
						<span class="ml-1">today</span>
					</div>
				</div>
			</div>
		{:else}
			<div class="card bg-base-100 shadow-sm">
				<div class="card-body">
					<span class="loading loading-bars loading-lg"></span>
				</div>
			</div>
		{/if}
	</div>

	<h2 class="my-6 text-xl font-semibold">Market Performance</h2>

	<div class="stats stats-vertical w-full bg-base-100 shadow-sm sm:stats-horizontal">
		{#if data.nifty50}
			<div class="stat">
				<div class="stat-title">NIFTY 50</div>

				<div class="stat-value">
					{formatPercent(data.nifty50.change.ytd)}
				</div>

				<div class="stat-desc">YTD</div>
			</div>

			<div class="stat">
				<div class="stat-title">1 Month</div>

				<div class={`stat-value ${changeClass(data.nifty50.change['1m'])}`}>
					{formatPercent(data.nifty50.change['1m'])}
				</div>

				<div class="stat-desc">NIFTY 50</div>
			</div>

			<div class="stat">
				<div class="stat-title">6 Months</div>

				<div class={`stat-value ${changeClass(data.nifty50.change['6m'])}`}>
					{formatPercent(data.nifty50.change['6m'])}
				</div>

				<div class="stat-desc">NIFTY 50</div>
			</div>

			<div class="stat">
				<div class="stat-title">52W Drawdown</div>

				<div class={`stat-value ${changeClass(data.nifty50.drawdownFrom52WeekHigh)}`}>
					{formatPercent(data.nifty50.drawdownFrom52WeekHigh)}
				</div>

				<div class="stat-desc">From 52W High</div>
			</div>
		{:else}
			<div class="stat">
				<span class="loading loading-bars loading-lg"></span>
			</div>
		{/if}
	</div>

	<!-- Commodities -->
	<h2 class="my-6 text-xl font-semibold">Commodities</h2>

	<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
		{#each [{ key: 'crudeOil', title: 'Crude Oil', icon: 'oil_barrel' }, { key: 'gold', title: 'Gold', icon: 'monetization_on' }, { key: 'copper', title: 'Copper', icon: 'construction' }] as commodity}
			{@const metric = data[commodity.key as keyof EconomyResponse] as MarketMetric | null}

			<div class="stats bg-base-100 shadow-sm">
				<div class="stat">
					<div class="stat-figure text-secondary">
						<i class="icon-thick text-2xl">{commodity.icon}</i>
					</div>

					<div class="stat-title">{commodity.title}</div>

					{#if metric}
						<div class="stat-value text-2xl">
							{formatNumber(metric.value)}
						</div>

						<div class="stat-desc">
							<span class={changeClass(metric.change['1d'])}>
								{formatPercent(metric.change['1d'])}
							</span>

							<span class="ml-1">today</span>
						</div>
					{:else}
						<span class="loading loading-bars loading-lg"></span>
					{/if}
				</div>
			</div>
		{/each}
	</div>

	<!-- Global Markets -->
	<h2 class="my-6 text-xl font-semibold">Global Markets</h2>

	<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
		{#each [{ key: 'sp500', title: 'S&P 500' }, { key: 'nasdaq', title: 'NASDAQ' }, { key: 'dowJones', title: 'Dow Jones' }, { key: 'us10y', title: 'US 10Y Yield' }] as market}
			{@const metric = data[market.key as keyof EconomyResponse] as MarketMetric | null}

			<div class="stats bg-base-100 shadow-sm">
				<div class="stat">
					<div class="stat-title">{market.title}</div>

					{#if metric}
						<div class="stat-value text-2xl">
							{formatNumber(metric.value)}
						</div>

						<div class="stat-desc">
							<span class={changeClass(metric.change['1d'])}>
								{formatPercent(metric.change['1d'])}
							</span>

							<span class="ml-1">today</span>
						</div>
					{:else}
						<span class="loading loading-bars loading-lg"></span>
					{/if}
				</div>
			</div>
		{/each}
	</div>

	<!-- Risk / Alternative Assets -->
	<h2 class="my-6 text-xl font-semibold">Risk & Alternative Assets</h2>

	<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
		{#if data.indiaVix}
			<div class="card bg-base-100 shadow-sm">
				<div class="card-body">
					<div class="flex items-center gap-3">
						<i class="icon-thick text-3xl text-secondary">warning</i>

						<div>
							<h2 class="card-title">Market Volatility</h2>
							<p class="text-sm text-base-content/60">India VIX</p>
						</div>
					</div>

					<div class="mt-4 flex items-baseline gap-3">
						<span class="text-4xl font-semibold">
							{formatNumber(data.indiaVix.value)}
						</span>

						<span class={changeClass(-data.indiaVix.change['1m']!)}>
							{formatPercent(data.indiaVix.change['1m'])}
						</span>
					</div>

					<div class="mt-2 text-sm text-base-content/60">1 month change</div>
				</div>
			</div>
		{/if}

		{#if data.bitcoin}
			<div class="card bg-base-100 shadow-sm">
				<div class="card-body">
					<div class="flex items-center gap-3">
						<i class="icon-thick text-3xl text-secondary">currency_bitcoin</i>

						<div>
							<h2 class="card-title">Bitcoin</h2>
							<p class="text-sm text-base-content/60">Risk Asset</p>
						</div>
					</div>

					<div class="mt-4 flex items-baseline gap-3">
						<span class="text-4xl font-semibold">
							${formatNumber(data.bitcoin.value)}
						</span>

						<span class={changeClass(data.bitcoin.change['1d'])}>
							{formatPercent(data.bitcoin.change['1d'])}
						</span>
					</div>

					<div class="mt-2 text-sm text-base-content/60">1 day change</div>
				</div>
			</div>
		{/if}
	</div>
{:else}
	<!-- Initial page loader -->
	<div class="flex min-h-64 items-center justify-center">
		<div class="flex flex-col items-center gap-4">
			<span class="loading loading-bars loading-lg"></span>
			<span class="text-xl font-semibold">Loading Economic Data</span>
		</div>
	</div>
{/if}
