<script lang="ts">
	let { params } = $props();
	import { LineChart, defaultChartPadding } from 'layerchart';
	import { onMount } from 'svelte';
	import { context } from '$lib';

	let history: Array<StockHistory> = $state([]);
	let data: TickerData = $state({});
	let summ_modal: HTMLDialogElement | undefined = $state(undefined);
	let news: Array<NewsItem> = $state([]);

	async function getCompanyData() {
		await fetch(`${context.api_url}/ticker/history/${params.ticker}/6mo`)
			.then((response) => response.json())
			.then((data) => {
				history = data.history;
				history = history.map((item): StockHistory => {
					return { ...item, Date: item.Date.split('T')[0] };
				});
			});
		await fetch(`${context.api_url}/ticker/info/${params.ticker}`)
			.then((response) => response.json())
			.then((response) => {
				data = response.data;
			});
		await fetch(`${context.api_url}/ticker/news/${params.ticker}`)
			.then((response) => response.json())
			.then((response) => {
				news = response.news;
			});
	}

	onMount(async () => {
		getCompanyData();
	});

	$effect(() => {
		if (params.ticker != null) {
			history = [];
			data = {};
			news = [];
			getCompanyData();
		}
	});
</script>

<div class="flex items-baseline my-4">
	{#if data.shortName != null}
		<h1 class="text-2xl font-semibold">{params.ticker}</h1>
		<span>.NSE</span>
		<a href={data.website}>
			<span class="icon text-xl mx-4">open_in_new</span>
		</a>
		<span class="mx-2 text-xl font-semibold">{data.longName}</span>

		<span class="ml-auto text-xl font-semibold">
			<i class="icon">currency_rupee</i>
			{Math.floor(data.marketCap! / 10 ** 5) / 100} Cr.
		</span>
		<span class="mx-2">Market Cap</span>
	{:else}
		<span class="loading loading-bars loading-lg mx-6"></span>
		<span class="text-xl font-semibold"> Loading Company Data </span>
	{/if}
</div>

{#if history.length > 0}
	<div class="p-4">
		<LineChart
			data={history}
			x="Date"
			y="Close"
			padding={defaultChartPadding({ right: 10 })}
			props={{ xAxis: { tickSpacing: 80 } }}
			height={300}
		/>
	</div>
{:else}
	<div class="mb-4">
		<span class="loading loading-bars loading-lg mx-6"></span>
		<span class="text-xl font-semibold"> Loading Company Share Price History </span>
	</div>
{/if}

{#if data.shortName != null}
	<div class="flex items-stretch gap-4">
		<div class="card bg-base-100 w-96 shadow-sm">
			<div class="card-body">
				<h2 class="card-title">Description</h2>
				<p>{data.longBusinessSummary?.slice(0, 300)}...</p>
				<div class="card-actions justify-end">
					<button
						class="btn btn-primary"
						onclick={() => {
							summ_modal?.showModal();
						}}>Read More</button
					>
				</div>
			</div>
		</div>

		<div class="flex flex-col items-stretch gap-4">
			<div class="stats shadow">
				<div class="stat">
					<div class="stat-figure text-secondary">
						<i class="icon-thick text-2xl">stacked_line_chart</i>
					</div>
					<div class="stat-title">Share Beta</div>
					<div class="stat-value">{data.beta?.toFixed(2)}</div>
					<div class="stat-desc">5 Years</div>
				</div>

				<div class="stat">
					<div class="stat-figure text-secondary">
						<i class="icon-thick text-2xl">sell</i>
					</div>
					<div class="stat-title">P/E Ratio</div>
					<div class="stat-value">{data.priceEpsCurrentYear?.toFixed(2)}</div>
					<div class="stat-desc">TTM</div>
				</div>

				<div class="stat">
					<div class="stat-figure text-secondary">
						<i class="icon-thick text-2xl">money_bag</i>
					</div>
					<div class="stat-title">Earnings per Share</div>
					<div class="stat-value">{data.epsCurrentYear?.toFixed(2)}</div>
					<div class="stat-desc">Current Year</div>
				</div>
			</div>
			<div class="stats shadow">
				<div class="stat">
					<div class="stat-figure text-secondary">
						<i class="icon-thick text-2xl">groups_3</i>
					</div>
					<div class="stat-title">Full Time Employees</div>
					<div class="stat-value">{data.fullTimeEmployees}</div>
				</div>
			</div>
			<div class="stats shadow">
				<div class="stat">
					<div class="stat-figure text-secondary">
						<i class="icon-thick text-2xl">category</i>
					</div>
					<div class="stat-title">Sector</div>
					<div class="stat-value">{data.sector}</div>
				</div>

				<div class="stat">
					<div class="stat-figure text-secondary">
						<i class="icon-thick text-2xl">style</i>
					</div>
					<div class="stat-title">Industry</div>
					<div class="stat-value text-xl">{data.industryDisp}</div>
				</div>
			</div>
		</div>

		<div class="stats stats-vertical shadow grow">
			<div class="stat">
				<div class="stat-title">Target Estimate Price</div>
				<div class="stat-value">{data.targetMeanPrice}</div>
				<div class="stat-desc">Next Year</div>
			</div>

			<div class="stat">
				<div class="stat-title">Avg. Daily Volume</div>
				<div class="stat-value">{data.averageDailyVolume3Month}</div>
				<div class="stat-desc">3 Months</div>
			</div>

			<div class="stat">
				<div class="stat-title">Range</div>
				<div class="stat-value">{data.fiftyTwoWeekRange?.split(' ').join('')}</div>
				<div class="stat-desc">52 Weeks</div>
			</div>
		</div>
	</div>

	<h2 class="text-xl font-semibold my-8">Recent News</h2>
	<div class="grid grid-cols-3 gap-4">
		{#each news as article}
			<a
				href={article.content.clickThroughUrl?.url ?? article.content.canonicalUrl.url}
				target="_blank"
				rel="noopener noreferrer"
				class="card card-side bg-base-200 shadow-sm transition-colors hover:bg-base-300"
			>
				{#if article.content.thumbnail}
					<figure class="w-40 shrink-0">
						<img
							src={article.content.thumbnail.resolutions[0]?.url}
							alt={article.content.thumbnail.caption || article.content.title}
							class="h-full w-full object-cover"
						/>
					</figure>
				{/if}

				<div class="card-body gap-2">
					<div class="flex items-center gap-2 text-sm text-base-content/60">
						<span>{article.content.provider.displayName}</span>
						<span>·</span>
						<time datetime={article.content.pubDate}>
							{new Date(article.content.pubDate).toLocaleDateString()}
						</time>
					</div>

					<h2 class="card-title text-base">
						{article.content.title}
					</h2>

					{#if article.content.summary}
						<p class="line-clamp-2 text-sm text-base-content/70">
							{article.content.summary}
						</p>
					{/if}
				</div>
			</a>
		{/each}
	</div>

	<dialog bind:this={summ_modal} class="modal">
		<div class="modal-box">
			<h3 class="text-lg font-bold">Full Business Description</h3>
			<p class="py-4">{data.longBusinessSummary}</p>
		</div>
		<form method="dialog" class="modal-backdrop">
			<button>close</button>
		</form>
	</dialog>
{:else}
	<span class="loading loading-bars loading-lg mx-6"></span>
	<span class="text-xl font-semibold"> Loading Company Data </span>
{/if}
