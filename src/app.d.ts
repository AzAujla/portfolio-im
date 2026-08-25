// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}

	interface CompanyMenuitem {
		name: string;
		sector: string;
		ticker: string;
	}
	interface StockHistory {
		Date: string;
		Open: number;
		Close: number;
		High: number;
		Low: number;
		Volume: number;
		Dividends: number;
		'Stock Splits': number;
	}

	interface TickerData {
		address1?: string;
		address2?: string;
		city?: string;
		zip?: string;
		country?: string;
		phone?: string;
		fax?: string;
		website?: string;

		industry?: string;
		industryKey?: string;
		industryDisp?: string;
		sector?: string;
		sectorKey?: string;
		sectorDisp?: string;

		longBusinessSummary?: string;
		fullTimeEmployees?: number;

		companyOfficers?: CompanyOfficer[];
		executiveTeam?: unknown[];

		auditRisk?: number;
		boardRisk?: number;
		compensationRisk?: number;
		shareHolderRightsRisk?: number;
		overallRisk?: number;

		governanceEpochDate?: number;
		compensationAsOfEpochDate?: number;
		irWebsite?: string;

		maxAge?: number;
		priceHint?: number;

		previousClose?: number;
		open?: number;
		dayLow?: number;
		dayHigh?: number;

		regularMarketPreviousClose?: number;
		regularMarketOpen?: number;
		regularMarketDayLow?: number;
		regularMarketDayHigh?: number;

		dividendRate?: number;
		dividendYield?: number;
		exDividendDate?: number;
		payoutRatio?: number;
		fiveYearAvgDividendYield?: number;

		beta?: number;
		trailingPE?: number;
		forwardPE?: number;
		pegRatio?: number;

		volume?: number;
		regularMarketVolume?: number;
		averageVolume?: number;
		averageVolume10days?: number;
		averageDailyVolume10Day?: number;

		bid?: number;
		ask?: number;
		bidSize?: number;
		askSize?: number;

		marketCap?: number;
		nonDilutedMarketCap?: number;

		fiftyTwoWeekLow?: number;
		fiftyTwoWeekHigh?: number;
		allTimeHigh?: number;
		allTimeLow?: number;

		fulldayPrice?: number;

		priceToSalesTrailing12Months?: number;
		fiftyDayAverage?: number;
		twoHundredDayAverage?: number;

		trailingAnnualDividendRate?: number;
		trailingAnnualDividendYield?: number;

		currency?: string;
		tradeable?: boolean;

		enterpriseValue?: number;
		profitMargins?: number;
		floatShares?: number;
		sharesOutstanding?: number;
		heldPercentInsiders?: number;
		heldPercentInstitutions?: number;
		impliedSharesOutstanding?: number;

		bookValue?: number;
		priceToBook?: number;

		lastFiscalYearEnd?: number;
		nextFiscalYearEnd?: number;
		mostRecentQuarter?: number;

		earningsQuarterlyGrowth?: number;
		earningsGrowth?: number;
		revenueGrowth?: number;

		netIncomeToCommon?: number;
		trailingEps?: number;
		forwardEps?: number;

		lastSplitFactor?: string;
		lastSplitDate?: number;

		enterpriseToRevenue?: number;
		enterpriseToEbitda?: number;

		grossProfits?: number;
		totalCash?: number;
		totalCashPerShare?: number;
		ebitda?: number;
		totalDebt?: number;
		totalRevenue?: number;
		debtToEquity?: number;
		revenuePerShare?: number;

		grossMargins?: number;
		ebitdaMargins?: number;
		operatingMargins?: number;
		financialCurrency?: string;

		symbol?: string;
		language?: string;
		region?: string;
		typeDisp?: string;
		quoteType?: string;
		quoteSourceName?: string;

		exchange?: string;
		messageBoardId?: string;
		exchangeTimezoneName?: string;
		exchangeTimezoneShortName?: string;
		gmtOffSetMilliseconds?: number;

		market?: string;
		esgPopulated?: boolean;

		regularMarketChangePercent?: number;
		regularMarketPrice?: number;
		regularMarketChange?: number;
		regularMarketTime?: number;

		targetHighPrice?: number;
		targetLowPrice?: number;
		targetMeanPrice?: number;
		targetMedianPrice?: number;

		recommendationMean?: number;
		recommendationKey?: string;
		numberOfAnalystOpinions?: number;

		averageDailyVolume3Month?: number;

		fiftyTwoWeekLowChange?: number;
		fiftyTwoWeekLowChangePercent?: number;
		fiftyTwoWeekRange?: string;

		fiftyTwoWeekHighChange?: number;
		fiftyTwoWeekHighChangePercent?: number;

		fiftyTwoWeekChange?: number;
		fiftyTwoWeekChangePercent?: number;
		SandP52WeekChange?: number;

		lastDividendValue?: number;
		lastDividendDate?: number;

		earningsTimestamp?: number;
		earningsTimestampStart?: number;
		earningsTimestampEnd?: number;

		earningsCallTimestampStart?: number;
		earningsCallTimestampEnd?: number;

		isEarningsDateEstimate?: boolean;

		epsTrailingTwelveMonths?: number;
		epsForward?: number;
		epsCurrentYear?: number;
		priceEpsCurrentYear?: number;

		shortName?: string;
		longName?: string;

		corporateActions?: unknown[];

		marketState?: string;

		fiftyDayAverageChange?: number;
		fiftyDayAverageChangePercent?: number;

		twoHundredDayAverageChange?: number;
		twoHundredDayAverageChangePercent?: number;

		sourceInterval?: number;
		exchangeDataDelayedBy?: number;

		averageAnalystRating?: string;
		customPriceAlertConfidence?: string;

		triggerable?: boolean;
		hasPrePostMarketData?: boolean;
		cryptoTradeable?: boolean;

		firstTradeDateMilliseconds?: number;

		regularMarketDayRange?: string;

		trailingPegRatio?: number | null;
	}

	interface CompanyOfficer {
		maxAge?: number;
		name: string;
		age?: number;
		title?: string;
		yearBorn?: number;
		fiscalYear?: number;
		totalPay?: number;
		exercisedValue?: number;
		unexercisedValue?: number;
	}

	interface NewsItem {
		id: string;
		content: NewsContent;
	}

	interface NewsContent {
		id: string;
		contentType: string;
		title: string;
		description: string;
		summary: string;
		pubDate: string;
		displayTime: string;
		isHosted: boolean;
		bypassModal: boolean;
		previewUrl: string | null;
		thumbnail: NewsThumbnail | null;
		provider: NewsProvider;
		canonicalUrl: NewsUrl;
		clickThroughUrl: NewsUrl | null;
		metadata: NewsMetadata;
		finance: NewsFinance;
		storyline: unknown;
	}

	interface NewsThumbnail {
		originalUrl: string;
		originalWidth: number;
		originalHeight: number;
		caption: string;
		resolutions: NewsThumbnailResolution[];
	}

	interface NewsThumbnailResolution {
		url: string;
		width: number;
		height: number;
		tag: string;
	}

	interface NewsProvider {
		displayName: string;
		url: string;
		sourceId: string;
	}

	interface NewsUrl {
		url: string;
		site: string;
		region: string;
		lang: string;
	}

	interface NewsMetadata {
		editorsPick: boolean;
	}

	interface NewsFinance {
		premiumFinance: {
			isPremiumNews: boolean;
			isPremiumFreeNews: boolean;
		};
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

	interface MarketMetric {
		value: number;
		change: {
			'1d': number | null;
			'1w': number | null;
			'1m': number | null;
			'3m': number | null;
			'6m': number | null;
			ytd: number | null;
			'1y': number | null;
		};
		'52WeekHigh': number;
		drawdownFrom52WeekHigh: number;
	}
}

export {};
