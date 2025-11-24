/* eslint-disable */
import gql from 'graphql-tag';
import * as Urql from 'urql';
export type Maybe<T> = T | null;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: string;
  String: string;
  Boolean: boolean;
  Int: number;
  Float: number;
};

export type AliasIndexMapping = {
  __typename?: 'AliasIndexMapping';
  aliasName: Scalars['String'];
  indexName: Scalars['String'];
};

export type AsinCustomerReviewInsights = {
  __typename?: 'AsinCustomerReviewInsights';
  noOfMentions: Scalars['Int'];
  percentOfMentions?: Maybe<Scalars['Float']>;
  noOfMentionsParentAsin?: Maybe<Scalars['Int']>;
  percentOfMentionsParentAsin?: Maybe<Scalars['Float']>;
  percentOfMentionsCategoryNiche?: Maybe<Scalars['Float']>;
  noOfMentionsChangeT180?: Maybe<Scalars['Float']>;
  childAsinsWithMostMentions?: Maybe<ChildAsinsWithMentions>;
  childAsinsWithLeastMentions?: Maybe<ChildAsinsWithMentions>;
  verbatims?: Maybe<Array<Scalars['String']>>;
  trends?: Maybe<Array<Maybe<AsinReviewsInsightsTrend>>>;
};

export type AsinCustomerReviewStarRatingImpact = {
  __typename?: 'AsinCustomerReviewStarRatingImpact';
  starRatingImpactAsin?: Maybe<Scalars['Float']>;
  starRatingImpactParentAsin?: Maybe<Scalars['Float']>;
  starRatingImpactCategoryNiche?: Maybe<Scalars['Float']>;
};

export type AsinCustomerReviewTopicInsights = {
  __typename?: 'AsinCustomerReviewTopicInsights';
  topic?: Maybe<Scalars['String']>;
  noOfMentions?: Maybe<Scalars['Int']>;
  verbatims?: Maybe<Array<Maybe<Scalars['String']>>>;
};

export type AsinCustomerReviewTopicInsightsInput = {
  topic?: Maybe<Scalars['String']>;
  noOfMentions?: Maybe<Scalars['Int']>;
  verbatims?: Maybe<Array<Maybe<Scalars['String']>>>;
};

export type AsinMetrics = {
  __typename?: 'AsinMetrics';
  asin: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  asinTitle: Scalars['String'];
  asinImageUrl: Scalars['String'];
  dimension?: Maybe<Dimension>;
  minimumPrice?: Maybe<Scalars['Float']>;
  maximumPrice?: Maybe<Scalars['Float']>;
  totalOfferDepth?: Maybe<Scalars['Int']>;
  avgOfferDepth?: Maybe<Scalars['Float']>;
  referralFee?: Maybe<Scalars['Float']>;
  fbaFee?: Maybe<Scalars['Float']>;
  asinClickCountT90?: Maybe<Scalars['Int']>;
  asinClickCountGrowthT90?: Maybe<Scalars['Float']>;
  asinClickCountT30?: Maybe<Scalars['Int']>;
  asinClickCountGrowthT30?: Maybe<Scalars['Float']>;
  browsePathFromLevel1?: Maybe<Array<Maybe<BrowseNode>>>;
  bestSellerRankings?: Maybe<Array<Maybe<BestSellerRaking>>>;
  brand: Scalars['String'];
  category: Scalars['String'];
  launchDate: Scalars['String'];
  /** @deprecated Currently unused, consider clickCountT360 */
  clickCount: Scalars['String'];
  clickCountT360?: Maybe<Scalars['Float']>;
  /** @deprecated Currently unused, consider clickShareT360 */
  clickShareT90: Scalars['String'];
  clickShareT360?: Maybe<Scalars['Float']>;
  /** @deprecated Currently unused, consider avgPriceT360 */
  avgPrice: Scalars['String'];
  avgPriceT360?: Maybe<Scalars['Float']>;
  avgPriceT90?: Maybe<Scalars['Float']>;
  totalReviews: Scalars['String'];
  customerRating: Scalars['String'];
  bestSellersRanking: Scalars['String'];
  /** @deprecated Currently unused, consider avgSellerVendorCountT360 */
  avgSellerVendorCount: Scalars['String'];
  avgSellerVendorCountT360?: Maybe<Scalars['Float']>;
  currency: Currency;
  asinNicheMetrics?: Maybe<Array<Maybe<AsinNicheMetric>>>;
  niches: Array<Niche>;
  asinPdr?: Maybe<AsinPdr>;
  lastUpdatedTimeISO8601: Scalars['String'];
};


export type AsinMetricsAsinPdrArgs = {
  request?: Maybe<AsinMetricsInput>;
};

export type AsinMetricsIngestionInput = {
  asin: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  asinTitle: Scalars['String'];
  asinImageUrl: Scalars['String'];
  dimension?: Maybe<DimensionInput>;
  minimumPrice?: Maybe<Scalars['Float']>;
  maximumPrice?: Maybe<Scalars['Float']>;
  totalOfferDepth?: Maybe<Scalars['Int']>;
  avgOfferDepth?: Maybe<Scalars['Float']>;
  referralFee?: Maybe<Scalars['Float']>;
  fbaFee?: Maybe<Scalars['Float']>;
  asinClickCountT90?: Maybe<Scalars['Int']>;
  asinClickCountGrowthT90?: Maybe<Scalars['Float']>;
  asinClickCountT30?: Maybe<Scalars['Int']>;
  asinClickCountGrowthT30?: Maybe<Scalars['Float']>;
  browsePathFromLevel1?: Maybe<Array<Maybe<BrowseNodeInput>>>;
  bestSellerRankings?: Maybe<Array<Maybe<BestSellerRakingInput>>>;
  brand: Scalars['String'];
  category: Scalars['String'];
  launchDate: Scalars['String'];
  avgPrice: Scalars['String'];
  avgPriceT360?: Maybe<Scalars['Float']>;
  avgPriceT90?: Maybe<Scalars['Float']>;
  totalReviews: Scalars['String'];
  customerRating: Scalars['String'];
  bestSellersRanking: Scalars['String'];
  avgSellerVendorCount: Scalars['String'];
  avgSellerVendorCountT360?: Maybe<Scalars['Float']>;
  currency: Currency;
  niches?: Maybe<Array<Maybe<AsinNicheMetricInput>>>;
  asinPdr?: Maybe<AsinPdrInput>;
};

export type AsinMetricsInput = {
  asin: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
};

export type AsinNicheMetric = {
  __typename?: 'AsinNicheMetric';
  nicheId: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  clickCount?: Maybe<Scalars['Float']>;
  clickShareT90?: Maybe<Scalars['Float']>;
  clickCountPercentageT90?: Maybe<Scalars['Float']>;
  searchVolumeGrowthT90?: Maybe<Scalars['Float']>;
  clickCountT360?: Maybe<Scalars['Float']>;
  clickShareT360?: Maybe<Scalars['Float']>;
  topSearchTerms?: Maybe<Array<Maybe<SearchTerms>>>;
  niche?: Maybe<Niche>;
};

export type AsinNicheMetricInput = {
  nicheId: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  clickCount: Scalars['String'];
  clickShareT90: Scalars['String'];
  clickCountPercentageT90?: Maybe<Scalars['Float']>;
  searchVolumeGrowthT90?: Maybe<Scalars['Float']>;
  clickCountT360?: Maybe<Scalars['Float']>;
  clickShareT360?: Maybe<Scalars['Float']>;
  topSearchTerms?: Maybe<Array<Maybe<SearchTermsInput>>>;
};

export type AsinPdrTopic = {
  __typename?: 'AsinPDRTopic';
  name: Scalars['String'];
  subTopics?: Maybe<Array<Maybe<AsinPdrTopic>>>;
  positiveReviewInsights?: Maybe<AsinCustomerReviewInsights>;
  negativeReviewInsights?: Maybe<AsinCustomerReviewInsights>;
  starRatingImpact?: Maybe<AsinCustomerReviewStarRatingImpact>;
};

export type AsinPdr = {
  __typename?: 'AsinPdr';
  asin: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  positiveCustomerReviewInsights?: Maybe<Array<Maybe<AsinCustomerReviewTopicInsights>>>;
  negativeCustomerReviewInsights?: Maybe<Array<Maybe<AsinCustomerReviewTopicInsights>>>;
  productStarRatingImpact?: Maybe<Array<Maybe<AsinProductStarRatingImpact>>>;
  lastUpdatedTimeISO8601: Scalars['String'];
};

export type AsinPdrInput = {
  asin: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  positiveCustomerReviewInsights?: Maybe<Array<Maybe<AsinCustomerReviewTopicInsightsInput>>>;
  negativeCustomerReviewInsights?: Maybe<Array<Maybe<AsinCustomerReviewTopicInsightsInput>>>;
  productStarRatingImpact?: Maybe<Array<Maybe<AsinProductStarRatingImpactInput>>>;
};

export type AsinProductStarRatingImpact = {
  __typename?: 'AsinProductStarRatingImpact';
  topic?: Maybe<Scalars['String']>;
  starRatingImpact?: Maybe<Scalars['Float']>;
};

export type AsinProductStarRatingImpactInput = {
  topic?: Maybe<Scalars['String']>;
  starRatingImpact?: Maybe<Scalars['Float']>;
};

export type AsinReviewsInsightsTrend = {
  __typename?: 'AsinReviewsInsightsTrend';
  datasetDate: Scalars['String'];
  percentOfMentions?: Maybe<Scalars['Float']>;
  percentOfMentionsParentAsin?: Maybe<Scalars['Float']>;
  percentOfMentionsCategoryNiche?: Maybe<Scalars['Float']>;
};

export type AuditInfo = {
  userType: User;
  userName: Scalars['String'];
  justification: Scalars['String'];
};

export type AxAsinDataAddpInput = {
  obfuscatedMarketplaceId: Scalars['String'];
  obfuscatedMerchantId: Scalars['String'];
  asin: Scalars['String'];
};

export type AxAsinFilter = {
  obfuscatedMarketplaceId: Scalars['String'];
  partnerAccountId?: Maybe<Scalars['String']>;
  categoryPath?: Maybe<Array<Maybe<Scalars['String']>>>;
  searchTermsFilter?: Maybe<SearchTermsFilter>;
  rangeFilters?: Maybe<Array<Maybe<AxRangeFilter>>>;
  asinIds?: Maybe<Array<Maybe<Scalars['String']>>>;
};

export const AxAsinFilterMetric = {
  Category: 'CATEGORY',
  AverageSellingPriceT90: 'AVERAGE_SELLING_PRICE_T90',
  NewOfferAspT360: 'NEW_OFFER_ASP_T360',
  TotalReviews: 'TOTAL_REVIEWS',
  AverageCustomerRating: 'AVERAGE_CUSTOMER_RATING',
  BestSellersRanking: 'BEST_SELLERS_RANKING',
  TotalClicksT360: 'TOTAL_CLICKS_T360',
  TotalClicksT30: 'TOTAL_CLICKS_T30',
  ClickCountMom: 'CLICK_COUNT_MOM',
  PrimeRate: 'PRIME_RATE',
  AsinAge: 'ASIN_AGE',
  AverageOfferDepthT90: 'AVERAGE_OFFER_DEPTH_T90',
  ProductSizeTier: 'PRODUCT_SIZE_TIER'
} as const;

export type AxAsinFilterMetric = typeof AxAsinFilterMetric[keyof typeof AxAsinFilterMetric];
export type AxAsinMetrics = {
  __typename?: 'AxAsinMetrics';
  obfuscatedMarketplaceId: Scalars['String'];
  asin: Scalars['String'];
  parentAsin: Scalars['String'];
  productName: Scalars['String'];
  asinImageUrl?: Maybe<Scalars['String']>;
  currency: Currency;
  brand?: Maybe<Scalars['String']>;
  category?: Maybe<Scalars['String']>;
  launchDate?: Maybe<Scalars['String']>;
  asinAge?: Maybe<Scalars['Float']>;
  averageSellingPriceT90?: Maybe<Scalars['Float']>;
  averageSellingPriceT360?: Maybe<Scalars['Float']>;
  totalReviews?: Maybe<Scalars['Float']>;
  averageCustomerRating?: Maybe<Scalars['Float']>;
  averageBestSellersRanking?: Maybe<Scalars['Float']>;
  totalOfferDepthT90?: Maybe<Scalars['Float']>;
  leafNodeCategory?: Maybe<Scalars['String']>;
  pageViewsT7?: Maybe<Scalars['Float']>;
  pageViewsT7StartDate?: Maybe<Scalars['String']>;
  pageViewsT7EndDate?: Maybe<Scalars['String']>;
  pageViewsLatest?: Maybe<Scalars['Float']>;
  pageViewsLatestDate?: Maybe<Scalars['String']>;
  length?: Maybe<Scalars['String']>;
  weight?: Maybe<Scalars['String']>;
  height?: Maybe<Scalars['String']>;
  breadth?: Maybe<Scalars['String']>;
  weightUom?: Maybe<Scalars['String']>;
  dimensionalUom?: Maybe<Scalars['String']>;
  productSizeTier?: Maybe<Scalars['String']>;
  newOfferMinPriceT90?: Maybe<Scalars['Float']>;
  newOfferMaxPriceT90?: Maybe<Scalars['Float']>;
  newOfferAvgDepthT90?: Maybe<Scalars['Float']>;
  clickCount?: Maybe<Scalars['Float']>;
  clickCountT360?: Maybe<Scalars['Float']>;
  purchasedClicksT360?: Maybe<Scalars['Float']>;
  clickCountT30?: Maybe<Scalars['Float']>;
  clickCountPrevT30?: Maybe<Scalars['Float']>;
  clickCountT90?: Maybe<Scalars['Float']>;
  clickCountPrevT90?: Maybe<Scalars['Float']>;
  clickCountMom?: Maybe<Scalars['Float']>;
  clickCountQoq?: Maybe<Scalars['Float']>;
  primeRate?: Maybe<Scalars['Float']>;
  productType?: Maybe<Scalars['String']>;
  productTypeId?: Maybe<Scalars['Int']>;
  glProductGroup?: Maybe<Scalars['Int']>;
  glProductGroupDesc?: Maybe<Scalars['String']>;
  fbaFeeT360?: Maybe<Scalars['Float']>;
  referralFeeT360?: Maybe<Scalars['Float']>;
  browsePathFromLevel1?: Maybe<Array<Maybe<AxBrowsePathType>>>;
  bestSellersRanking?: Maybe<Array<Maybe<AxBestSellersRankingType>>>;
  lastUpdated?: Maybe<Scalars['Float']>;
  isExactMatch: Scalars['Boolean'];
};

export type AxAsinTrends = {
  __typename?: 'AxAsinTrends';
  asin: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  datasetDate: Scalars['String'];
  clickCountT7?: Maybe<Scalars['Int']>;
  averagePriceT7?: Maybe<Scalars['Float']>;
  totalOfferDepthT7?: Maybe<Scalars['Int']>;
  reviewCount?: Maybe<Scalars['Int']>;
  reviewRating?: Maybe<Scalars['Float']>;
  bestSellerRanking?: Maybe<Scalars['Int']>;
};

export type AxAsinTrendsAndPdrAddp = {
  __typename?: 'AxAsinTrendsAndPdrAddp';
  asinTrends?: Maybe<Array<Maybe<AxAsinTrends>>>;
  positiveCustomerReviewInsights?: Maybe<Array<Maybe<AsinCustomerReviewTopicInsights>>>;
  negativeCustomerReviewInsights?: Maybe<Array<Maybe<AsinCustomerReviewTopicInsights>>>;
  productStarRatingImpact?: Maybe<Array<Maybe<AsinProductStarRatingImpact>>>;
  pdrTopics?: Maybe<Array<Maybe<AsinPdrTopic>>>;
  lastUpdatedTimeISO8601?: Maybe<Scalars['String']>;
};

export type AxBestSellersRankingType = {
  __typename?: 'AxBestSellersRankingType';
  category?: Maybe<Scalars['String']>;
  rank?: Maybe<Scalars['Int']>;
};

export type AxBrowsePathType = {
  __typename?: 'AxBrowsePathType';
  browseNodeId?: Maybe<Scalars['String']>;
  browseNodeName?: Maybe<Scalars['String']>;
};

export type AxLatestCompletedIngestionDate = {
  __typename?: 'AxLatestCompletedIngestionDate';
  latestDailyIngestionDate?: Maybe<Scalars['String']>;
};

export type AxRangeFilter = {
  metric: AxAsinFilterMetric;
  minimum?: Maybe<Scalars['Float']>;
  maximum?: Maybe<Scalars['Float']>;
};

export type AxSearchResults = {
  __typename?: 'AxSearchResults';
  searchResults: Array<Scalars['String']>;
};

export type BestSellerRaking = {
  __typename?: 'BestSellerRaking';
  rank: Scalars['Int'];
  category: Scalars['String'];
};

export type BestSellerRakingInput = {
  rank: Scalars['Int'];
  category: Scalars['String'];
};

export type BrowseFilter = {
  browseNodeId: Scalars['String'];
};

export type BrowseNode = {
  __typename?: 'BrowseNode';
  browseNodeId: Scalars['String'];
  browseNodeName: Scalars['String'];
  isLeafNode?: Maybe<Scalars['Boolean']>;
  isRootNode?: Maybe<Scalars['Boolean']>;
  hasNoResults?: Maybe<Scalars['Boolean']>;
};

export type BrowseNodeInput = {
  browseNodeId: Scalars['String'];
  browseNodeName: Scalars['String'];
  obfuscatedMarketplaceId?: Maybe<Scalars['String']>;
  parentBrowseNodeId?: Maybe<Scalars['String']>;
  rootBrowseNodeId?: Maybe<Scalars['String']>;
  rootBrowseNodeName?: Maybe<Scalars['String']>;
  isRootNode?: Maybe<Scalars['String']>;
  isLeafNode?: Maybe<Scalars['Boolean']>;
  hasNoResults?: Maybe<Scalars['Boolean']>;
  nicheCount?: Maybe<Scalars['Int']>;
  trailing12MonthGMS?: Maybe<Scalars['Float']>;
};

export type BrowsePath = {
  __typename?: 'BrowsePath';
  rootBrowseNode: BrowseNode;
  level1BrowseNode: BrowseNode;
  level2BrowseNode: BrowseNode;
  level3BrowseNode: BrowseNode;
  level4BrowseNode?: Maybe<BrowseNode>;
  browseNodes?: Maybe<Array<BrowseNode>>;
};

export type BrowsePathInput = {
  rootBrowseNode: BrowseNodeInput;
  level1BrowseNode: BrowseNodeInput;
  level2BrowseNode: BrowseNodeInput;
  level3BrowseNode: BrowseNodeInput;
  level4BrowseNode?: Maybe<BrowseNodeInput>;
  browseNodes?: Maybe<Array<BrowseNodeInput>>;
};

export type BulkIngestAsinMetricsRequest = {
  auditInfo: AuditInfo;
  lastUpdatedTimeISO8601: Scalars['String'];
  asinMetrics: Array<AsinMetricsIngestionInput>;
  ingestToCurrentIndex?: Maybe<Scalars['Boolean']>;
};

export type BulkIngestAsinMetricsResponse = {
  __typename?: 'BulkIngestAsinMetricsResponse';
  failedItems?: Maybe<Array<Maybe<FailedAsinMetric>>>;
};

export type BulkIngestAsinPdrRequest = {
  auditInfo: AuditInfo;
  lastUpdatedTimeISO8601: Scalars['String'];
  asinPdr: Array<AsinPdrInput>;
  ingestToCurrentIndex?: Maybe<Scalars['Boolean']>;
};

export type BulkIngestAsinPdrResponse = {
  __typename?: 'BulkIngestAsinPdrResponse';
  failedItems?: Maybe<Array<Maybe<FailedAsinPdr>>>;
};

export type BulkIngestBrowseTreeRequest = {
  auditInfo: AuditInfo;
  lastUpdatedTimeISO8601: Scalars['String'];
  browseNodes: Array<BrowseNodeInput>;
  ingestToCurrentIndex?: Maybe<Scalars['Boolean']>;
};

export type BulkIngestBrowseTreeResponse = {
  __typename?: 'BulkIngestBrowseTreeResponse';
  failedItems?: Maybe<Array<Maybe<FailedBrowseNode>>>;
};

export type BulkIngestMerchantInfoRequest = {
  auditInfo: AuditInfo;
  lastUpdatedTimeISO8601: Scalars['String'];
  merchantInfo: Array<MerchantInfoIngestionInput>;
  ingestToCurrentIndex?: Maybe<Scalars['Boolean']>;
};

export type BulkIngestMerchantInfoResponse = {
  __typename?: 'BulkIngestMerchantInfoResponse';
  failedItems?: Maybe<Array<Maybe<FailedMerchantInfo>>>;
};

export type BulkIngestNicheMetricsRequest = {
  auditInfo: AuditInfo;
  lastUpdatedTimeISO8601: Scalars['String'];
  nicheMetrics: Array<NicheMetricsIngestionInput>;
  ingestToCurrentIndex?: Maybe<Scalars['Boolean']>;
};

export type BulkIngestNicheMetricsResponse = {
  __typename?: 'BulkIngestNicheMetricsResponse';
  failedItems?: Maybe<Array<Maybe<FailedNicheMetrics>>>;
};

export type BulkIngestNichePdrRequest = {
  auditInfo: AuditInfo;
  lastUpdatedTimeISO8601: Scalars['String'];
  nichePdr: Array<NichePdrInput>;
  ingestToCurrentIndex?: Maybe<Scalars['Boolean']>;
};

export type BulkIngestNichePdrResponse = {
  __typename?: 'BulkIngestNichePdrResponse';
  failedItems?: Maybe<Array<Maybe<FailedNichePdr>>>;
};

export type BulkIngestNichePurchaseDriversRequest = {
  nichePurchaseDrivers: Array<NichePurchaseDriverIngestionInfo>;
  auditInfo: AuditInfo;
  lastUpdatedTimeISO8601: Scalars['String'];
  ingestToCurrentIndex?: Maybe<Scalars['Boolean']>;
};

export type BulkIngestNichePurchaseDriversResponse = {
  __typename?: 'BulkIngestNichePurchaseDriversResponse';
  failedItems?: Maybe<Array<Maybe<FailedNichePurchaseDriver>>>;
};

export type BulkIngestNicheTrendsRequest = {
  auditInfo: AuditInfo;
  lastUpdatedTimeISO8601: Scalars['String'];
  trendsMetrics: Array<TrendsMetricsIngestionInput>;
};

export type BulkIngestNicheTrendsResponse = {
  __typename?: 'BulkIngestNicheTrendsResponse';
  failedItems: Array<Maybe<FailedTrendsMetric>>;
};

export type BulkIngestPurchaseIntentRequest = {
  auditInfo: AuditInfo;
  lastUpdatedTimeISO8601: Scalars['String'];
  purchaseIntents: Array<PurchaseIntentIngestionInput>;
  ingestToCurrentIndex?: Maybe<Scalars['Boolean']>;
};

export type BulkIngestPurchaseIntentResponse = {
  __typename?: 'BulkIngestPurchaseIntentResponse';
  failedItems: Array<FailedPurchaseIntent>;
};

export type BulkIngestSearchTermMetricsRequest = {
  auditInfo: AuditInfo;
  lastUpdatedTimeISO8601: Scalars['String'];
  searchTermMetrics: Array<SearchTermMetricsIngestionInput>;
  ingestToCurrentIndex?: Maybe<Scalars['Boolean']>;
};

export type BulkIngestSearchTermMetricsResponse = {
  __typename?: 'BulkIngestSearchTermMetricsResponse';
  failedItems?: Maybe<Array<Maybe<FailedSearchTermMetric>>>;
};

export type BulkIngestTrendsMetricsRequest = {
  auditInfo: AuditInfo;
  lastUpdatedTimeISO8601: Scalars['String'];
  trendsMetrics: Array<TrendsMetricsIngestionInput>;
  ingestToCurrentIndex?: Maybe<Scalars['Boolean']>;
};

export type BulkIngestTrendsMetricsResponse = {
  __typename?: 'BulkIngestTrendsMetricsResponse';
  failedItems?: Maybe<Array<Maybe<FailedTrendsMetric>>>;
};

export type ChildAsinsWithMentions = {
  __typename?: 'ChildAsinsWithMentions';
  asins?: Maybe<Array<Scalars['String']>>;
  noOfMentions?: Maybe<Scalars['Int']>;
  percentOfMentions?: Maybe<Scalars['Float']>;
};

export const Currency = {
  Usd: 'USD',
  Mxn: 'MXN',
  Cad: 'CAD',
  Brl: 'BRL',
  Eur: 'EUR',
  Gbp: 'GBP',
  Try: 'TRY',
  Inr: 'INR',
  Egp: 'EGP',
  Rub: 'RUB',
  Aed: 'AED',
  Sar: 'SAR',
  Jpy: 'JPY',
  Aud: 'AUD',
  Sgd: 'SGD',
  Cny: 'CNY',
  Sek: 'SEK'
} as const;

export type Currency = typeof Currency[keyof typeof Currency];
export type CustomerReviewInsightsInput = {
  positiveCustomerReviewInsights?: Maybe<Array<Maybe<CustomerReviewTopicInsightsInput>>>;
  negativeCustomerReviewInsights?: Maybe<Array<Maybe<CustomerReviewTopicInsightsInput>>>;
  productStarRatingImpact?: Maybe<Array<Maybe<ProductStarRatingImpactInput>>>;
  lastUpdatedTimeISO8601?: Maybe<Scalars['String']>;
};

export type CustomerReviewTopicInsights = {
  __typename?: 'CustomerReviewTopicInsights';
  topic: Scalars['String'];
  noOfMentions: Scalars['Int'];
  verbatims?: Maybe<Array<Maybe<Scalars['String']>>>;
};

export type CustomerReviewTopicInsightsInput = {
  topic: Scalars['String'];
  noOfMentions: Scalars['Int'];
  verbatims?: Maybe<Array<Maybe<Scalars['String']>>>;
};

export type DeleteOldIndicesRequest = {
  iso8601Date?: Maybe<Scalars['String']>;
  noOfIndicesToRetain?: Maybe<Scalars['Int']>;
  ingestionType?: Maybe<IngestionType>;
};

export type DeleteOldIndicesResponse = {
  __typename?: 'DeleteOldIndicesResponse';
  failure: Scalars['Boolean'];
};

export type DeleteTestingIndexRequest = {
  /** When IngestionType is not provided, the API will default to delete the indices for all weekly ingestion types. */
  ingestionType?: Maybe<IngestionType>;
  iso8601IndexDate?: Maybe<Scalars['String']>;
};

export type DeleteTestingIndexResponse = {
  __typename?: 'DeleteTestingIndexResponse';
  failure: Scalars['Boolean'];
};

export type DeleteUserSavedItemInput = {
  id: Scalars['String'];
  itemType: ItemType;
  obfuscatedMarketplaceId: Scalars['String'];
};

export const DeleteUserSavedItemsErrorType = {
  GenericError: 'GENERIC_ERROR',
  InvalidInputData: 'INVALID_INPUT_DATA',
  UnsupportedMarketplace: 'UNSUPPORTED_MARKETPLACE'
} as const;

export type DeleteUserSavedItemsErrorType = typeof DeleteUserSavedItemsErrorType[keyof typeof DeleteUserSavedItemsErrorType];
export type DeleteUserSavedItemsInput = {
  items: Array<DeleteUserSavedItemInput>;
};

export type DeleteUserSavedItemsResponse = {
  __typename?: 'DeleteUserSavedItemsResponse';
  validationFailed: Scalars['Boolean'];
  validationErrorType?: Maybe<DeleteUserSavedItemsErrorType>;
};

export type Dimension = {
  __typename?: 'Dimension';
  length?: Maybe<Scalars['Float']>;
  breadth?: Maybe<Scalars['Float']>;
  height?: Maybe<Scalars['Float']>;
  weight?: Maybe<Scalars['Float']>;
  dimensionalUom?: Maybe<Scalars['String']>;
  weightUom?: Maybe<Scalars['String']>;
};

export type DimensionInput = {
  length?: Maybe<Scalars['Float']>;
  breadth?: Maybe<Scalars['Float']>;
  height?: Maybe<Scalars['Float']>;
  weight?: Maybe<Scalars['Float']>;
  dimensionalUom?: Maybe<Scalars['String']>;
  weightUom?: Maybe<Scalars['String']>;
};

export type ElasticSearchStats = {
  __typename?: 'ElasticSearchStats';
  dataLastUpdatedDate: Scalars['String'];
  dataAgeInDays: Scalars['Int'];
  dataAgeInHours: Scalars['Float'];
  aliasIndexMappings: Array<AliasIndexMapping>;
};

export type FailedAsinMetric = {
  __typename?: 'FailedAsinMetric';
  asin: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  reason: Scalars['String'];
};

export type FailedAsinPdr = {
  __typename?: 'FailedAsinPdr';
  asin: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  reason: Scalars['String'];
};

export type FailedBrowseNode = {
  __typename?: 'FailedBrowseNode';
  browseNodeId: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  reason: Scalars['String'];
};

export type FailedMerchantInfo = {
  __typename?: 'FailedMerchantInfo';
  obfuscatedMerchantId: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  reason: Scalars['String'];
};

export type FailedNicheMetrics = {
  __typename?: 'FailedNicheMetrics';
  nicheId: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  reason: Scalars['String'];
};

export type FailedNichePdr = {
  __typename?: 'FailedNichePdr';
  nicheId: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  reason: Scalars['String'];
};

export type FailedNichePurchaseDriver = {
  __typename?: 'FailedNichePurchaseDriver';
  nicheId: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  reason: Scalars['String'];
};

export type FailedPurchaseIntent = {
  __typename?: 'FailedPurchaseIntent';
  id: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  reason: Scalars['String'];
};

export type FailedSearchTermMetric = {
  __typename?: 'FailedSearchTermMetric';
  searchTermId: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  reason: Scalars['String'];
};

export type FailedTrendsMetric = {
  __typename?: 'FailedTrendsMetric';
  nicheId: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  datasetDate: Scalars['String'];
  reason: Scalars['String'];
};

export type FlipAliasRequest = {
  iso8601Date: Scalars['String'];
  ingestionType?: Maybe<IngestionType>;
  forceFlip?: Maybe<Scalars['Boolean']>;
};

export type FlipAliasResponse = {
  __typename?: 'FlipAliasResponse';
  failure: Scalars['Boolean'];
};

export type GetLendingOfferDetailsResponse = {
  __typename?: 'GetLendingOfferDetailsResponse';
  isContentAvailable?: Maybe<Scalars['Boolean']>;
  lendingOfferDetails?: Maybe<LendingOfferDetails>;
};

export type GetStatsResponse = {
  __typename?: 'GetStatsResponse';
  esStats: ElasticSearchStats;
};

export type HealthCheckResponse = {
  __typename?: 'HealthCheckResponse';
  healthy: Scalars['Boolean'];
};

export const IngestionType = {
  NichePdr: 'NICHE_PDR',
  SearchTerms: 'SEARCH_TERMS',
  Asins: 'ASINS',
  Niches: 'NICHES',
  Merchants: 'MERCHANTS',
  BrowseNodes: 'BROWSE_NODES',
  TrendsMetrics: 'TRENDS_METRICS',
  NicheTrends: 'NICHE_TRENDS',
  NichePurchaseDrivers: 'NICHE_PURCHASE_DRIVERS'
} as const;

export type IngestionType = typeof IngestionType[keyof typeof IngestionType];
export const ItemType = {
  Niche: 'NICHE',
  Asin: 'ASIN'
} as const;

export type ItemType = typeof ItemType[keyof typeof ItemType];
export type LaunchPotential = {
  __typename?: 'LaunchPotential';
  productCount?: Maybe<Stats>;
  /** @deprecated Currently unused, consider sponsoredProductsPercentageT360 */
  sponsoredProductsPercentage?: Maybe<Stats>;
  sponsoredProductsPercentageT360?: Maybe<Stats>;
  /** @deprecated Currently unused, consider primeProductsPercentageT360 */
  primeProductsPercentage?: Maybe<Stats>;
  primeProductsPercentageT360?: Maybe<Stats>;
  /** @deprecated Currently unused, consider top5ProductsClickShareT360 */
  top5ProductsClickShare?: Maybe<Stats>;
  top5ProductsClickShareT360?: Maybe<Stats>;
  top5BrandsClickShare?: Maybe<Stats>;
  /** @deprecated Currently unused, consider top5BrandsClickShare */
  top5BrandsClickShareT360?: Maybe<Stats>;
  /** @deprecated Currently unused, consider top20ProductsClickShareT360 */
  top20ProductsClickShare?: Maybe<Stats>;
  top20ProductsClickShareT360?: Maybe<Stats>;
  top20BrandsClickShare?: Maybe<Stats>;
  /** @deprecated Currently unused, consider top20BrandsClickShare */
  top20BrandsClickShareT360?: Maybe<Stats>;
  avgBestSellerRank?: Maybe<Stats>;
  avgProductPrice?: Maybe<Stats>;
  avgReviewCount?: Maybe<Stats>;
  avgReviewRating?: Maybe<Stats>;
  brandCount?: Maybe<Stats>;
  /** @deprecated Currently unused, consider brandCount */
  brandCountT360?: Maybe<Stats>;
  /** @deprecated Currently unused, consider sellingPartnerCountT360 */
  sellingPartnerCount?: Maybe<Stats>;
  sellingPartnerCountT360?: Maybe<Stats>;
  /** @deprecated Currently unused, consider avgBrandAgeT360 */
  avgBrandAge?: Maybe<Stats>;
  avgBrandAgeT360?: Maybe<Stats>;
  avgSellingPartnerAge?: Maybe<Stats>;
  newProductsLaunchedT90?: Maybe<Stats>;
  successfulLaunchesT90?: Maybe<Stats>;
  newProductsLaunchedT180?: Maybe<Stats>;
  successfulLaunchesT180?: Maybe<Stats>;
  newProductsLaunchedT360?: Maybe<Stats>;
  successfulLaunchesT360?: Maybe<Stats>;
  /** @deprecated Currently unused, consider avgOOSRateT360 */
  avgOOSRate?: Maybe<Stats>;
  avgOOSRateT360?: Maybe<Stats>;
  avgDetailPageQuality?: Maybe<Stats>;
};

export type LaunchPotentialIngestionInput = {
  productCount?: Maybe<StatsInput>;
  sponsoredProductsPercentage?: Maybe<StatsInput>;
  sponsoredProductsPercentageT360?: Maybe<StatsInput>;
  primeProductsPercentage?: Maybe<StatsInput>;
  primeProductsPercentageT360?: Maybe<StatsInput>;
  top5ProductsClickShare?: Maybe<StatsInput>;
  top5ProductsClickShareT360?: Maybe<StatsInput>;
  top5BrandsClickShare?: Maybe<StatsInput>;
  top5BrandsClickShareT360?: Maybe<StatsInput>;
  top20ProductsClickShare?: Maybe<StatsInput>;
  top20ProductsClickShareT360?: Maybe<StatsInput>;
  top20BrandsClickShare?: Maybe<StatsInput>;
  top20BrandsClickShareT360?: Maybe<StatsInput>;
  avgBestSellerRank?: Maybe<StatsInput>;
  avgProductPrice?: Maybe<StatsInput>;
  avgReviewCount?: Maybe<StatsInput>;
  avgReviewRating?: Maybe<StatsInput>;
  brandCount?: Maybe<StatsInput>;
  brandCountT360?: Maybe<StatsInput>;
  sellingPartnerCount?: Maybe<StatsInput>;
  sellingPartnerCountT360?: Maybe<StatsInput>;
  avgBrandAge?: Maybe<StatsInput>;
  avgBrandAgeT360?: Maybe<StatsInput>;
  avgSellingPartnerAge?: Maybe<StatsInput>;
  newProductsLaunchedT90?: Maybe<StatsInput>;
  successfulLaunchesT90?: Maybe<StatsInput>;
  newProductsLaunchedT180?: Maybe<StatsInput>;
  successfulLaunchesT180?: Maybe<StatsInput>;
  newProductsLaunchedT360?: Maybe<StatsInput>;
  successfulLaunchesT360?: Maybe<StatsInput>;
  avgOOSRate?: Maybe<StatsInput>;
  avgOOSRateT360?: Maybe<StatsInput>;
  avgDetailPageQuality?: Maybe<StatsInput>;
};

export type LendingOfferDetails = {
  __typename?: 'LendingOfferDetails';
  maxLendingOffer?: Maybe<Scalars['Float']>;
  currency?: Maybe<Currency>;
};

export type MerchantInfo = {
  __typename?: 'MerchantInfo';
  obfuscatedMerchantId: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  browsePaths: Array<Maybe<BrowsePath>>;
  bestLeafNodeIds?: Maybe<Array<Maybe<Scalars['String']>>>;
  merchantNiches?: Maybe<Array<Maybe<MerchantNiche>>>;
  lastUpdatedTimeISO8601: Scalars['String'];
};

export type MerchantInfoIngestionInput = {
  obfuscatedMerchantId: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  browsePaths: Array<BrowsePathInput>;
  bestLeafNodeIds?: Maybe<Array<Maybe<Scalars['String']>>>;
  merchantNiches?: Maybe<Array<Maybe<MerchantNicheInput>>>;
};

export type MerchantInfoRequest = {
  obfuscatedMerchantId: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
};

export type MerchantNiche = {
  __typename?: 'MerchantNiche';
  nicheId?: Maybe<Scalars['String']>;
  obfuscatedMarketplaceId?: Maybe<Scalars['String']>;
  nicheTitle?: Maybe<Scalars['String']>;
  referenceAsinImageUrl?: Maybe<Scalars['String']>;
  totalAsinClickShare?: Maybe<Scalars['Float']>;
};

export type MerchantNicheInput = {
  nicheId?: Maybe<Scalars['String']>;
  obfuscatedMarketplaceId?: Maybe<Scalars['String']>;
  nicheTitle?: Maybe<Scalars['String']>;
  referenceAsinImageUrl?: Maybe<Scalars['String']>;
  totalAsinClickShare?: Maybe<Scalars['Float']>;
};

export const Metric = {
  SearchVolumeT90: 'SEARCH_VOLUME_T90',
  SearchVolumeGrowthT90: 'SEARCH_VOLUME_GROWTH_T90',
  SearchVolumeGrowthT90Diff: 'SEARCH_VOLUME_GROWTH_T90_DIFF',
  SearchVolumeT360: 'SEARCH_VOLUME_T360',
  SearchVolumeGrowthT180: 'SEARCH_VOLUME_GROWTH_T180',
  SearchVolumeGrowthT360: 'SEARCH_VOLUME_GROWTH_T360',
  MinimumUnitsSoldT90: 'MINIMUM_UNITS_SOLD_T90',
  MaximumUnitsSoldT90: 'MAXIMUM_UNITS_SOLD_T90',
  MinimumUnitsSoldT360: 'MINIMUM_UNITS_SOLD_T360',
  MaximumUnitsSoldT360: 'MAXIMUM_UNITS_SOLD_T360',
  MinimumAverageUnitsSoldT360: 'MINIMUM_AVERAGE_UNITS_SOLD_T360',
  MaximumAverageUnitsSoldT360: 'MAXIMUM_AVERAGE_UNITS_SOLD_T360',
  SalesPotentialScore: 'SALES_POTENTIAL_SCORE',
  ProductCount: 'PRODUCT_COUNT',
  AveragePrice: 'AVERAGE_PRICE',
  Demand: 'DEMAND',
  NicheType: 'NICHE_TYPE',
  ReturnRateT360: 'RETURN_RATE_T360'
} as const;

export type Metric = typeof Metric[keyof typeof Metric];
export type MultiSelectFilter = {
  metric: Metric;
  metricValues: Array<Maybe<Scalars['String']>>;
};

export type Mutation = {
  __typename?: 'Mutation';
  bulkIngestAsinMetricsData: BulkIngestAsinMetricsResponse;
  bulkIngestSearchTermMetricsData: BulkIngestSearchTermMetricsResponse;
  bulkIngestTrendsMetricsData: BulkIngestTrendsMetricsResponse;
  bulkIngestMerchantInfoData: BulkIngestMerchantInfoResponse;
  bulkIngestNicheMetricsData: BulkIngestNicheMetricsResponse;
  bulkIngestBrowseTree: BulkIngestBrowseTreeResponse;
  bulkIngestNichePdrData: BulkIngestNichePdrResponse;
  bulkIngestNicheTrendsData: BulkIngestNicheTrendsResponse;
  bulkIngestPurchaseIntentData: BulkIngestPurchaseIntentResponse;
  flipAlias: FlipAliasResponse;
  deleteOldIndices: DeleteOldIndicesResponse;
  setupTestingIndex: SetupTestingIndexResponse;
  bulkIngestNichePurchaseDriverData: BulkIngestNichePurchaseDriversResponse;
  deleteTestingIndex: DeleteTestingIndexResponse;
  saveUserItems: SaveUserItemsResponse;
  deleteUserSavedItems: DeleteUserSavedItemsResponse;
};


export type MutationBulkIngestAsinMetricsDataArgs = {
  input: BulkIngestAsinMetricsRequest;
};


export type MutationBulkIngestSearchTermMetricsDataArgs = {
  input: BulkIngestSearchTermMetricsRequest;
};


export type MutationBulkIngestTrendsMetricsDataArgs = {
  input: BulkIngestTrendsMetricsRequest;
};


export type MutationBulkIngestMerchantInfoDataArgs = {
  input: BulkIngestMerchantInfoRequest;
};


export type MutationBulkIngestNicheMetricsDataArgs = {
  input: BulkIngestNicheMetricsRequest;
};


export type MutationBulkIngestBrowseTreeArgs = {
  input: BulkIngestBrowseTreeRequest;
};


export type MutationBulkIngestNichePdrDataArgs = {
  input: BulkIngestNichePdrRequest;
};


export type MutationBulkIngestNicheTrendsDataArgs = {
  input: BulkIngestNicheTrendsRequest;
};


export type MutationBulkIngestPurchaseIntentDataArgs = {
  input: BulkIngestPurchaseIntentRequest;
};


export type MutationFlipAliasArgs = {
  input: FlipAliasRequest;
};


export type MutationDeleteOldIndicesArgs = {
  input?: Maybe<DeleteOldIndicesRequest>;
};


export type MutationSetupTestingIndexArgs = {
  input: SetupTestingIndexRequest;
};


export type MutationBulkIngestNichePurchaseDriverDataArgs = {
  input: BulkIngestNichePurchaseDriversRequest;
};


export type MutationDeleteTestingIndexArgs = {
  input: DeleteTestingIndexRequest;
};


export type MutationSaveUserItemsArgs = {
  input: SaveUserItemsInput;
};


export type MutationDeleteUserSavedItemsArgs = {
  input?: Maybe<DeleteUserSavedItemsInput>;
};

export type Niche = {
  __typename?: 'Niche';
  nicheId: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  nicheTitle: Scalars['String'];
  referenceAsinImageUrl: Scalars['String'];
  currency: Currency;
  browsePathDepth?: Maybe<Scalars['Int']>;
  nicheBrowsePath?: Maybe<Array<Maybe<BrowseNode>>>;
  nicheSummary: NicheSummary;
  launchPotential: LaunchPotential;
  searchTermMetrics: Array<SearchTermMetrics>;
  topSearchTermNames?: Maybe<Array<Maybe<Scalars['String']>>>;
  topSearchTermMetrics: Array<SearchTermMetrics>;
  asinMetrics: Array<AsinMetrics>;
  trendsMetrics?: Maybe<Array<Maybe<TrendsMetrics>>>;
  highlightedTrendsMetrics?: Maybe<Array<Maybe<TrendsMetrics>>>;
  nichePdr?: Maybe<NichePdr>;
  nichePurchaseDrivers?: Maybe<NichePurchaseDriverInfo>;
  lastUpdatedTimeISO8601: Scalars['String'];
};


export type NicheSearchTermMetricsArgs = {
  request?: Maybe<NicheInput>;
};


export type NicheAsinMetricsArgs = {
  request?: Maybe<NicheInput>;
};


export type NicheTrendsMetricsArgs = {
  request?: Maybe<NicheInput>;
};


export type NicheNichePdrArgs = {
  request?: Maybe<NicheInput>;
};


export type NicheNichePurchaseDriversArgs = {
  request?: Maybe<NicheInput>;
};

export type NicheCustomerReturnsInsights = {
  __typename?: 'NicheCustomerReturnsInsights';
  percentOfMentions: Scalars['Float'];
  percentOfMentionsChangeT180?: Maybe<Scalars['Float']>;
  trends?: Maybe<Array<Maybe<NicheReturnsInsightsTrend>>>;
};

export type NicheCustomerReturnsInsightsInput = {
  percentOfMentions: Scalars['Float'];
  percentOfMentionsChangeT180?: Maybe<Scalars['Float']>;
  trends?: Maybe<Array<Maybe<NicheReturnsInsightsTrendInput>>>;
};

export type NicheCustomerReviewInsights = {
  __typename?: 'NicheCustomerReviewInsights';
  percentOfMentions: Scalars['Float'];
  verbatims?: Maybe<Array<Scalars['String']>>;
  percentOfMentionsChangeT180?: Maybe<Scalars['Float']>;
  trends?: Maybe<Array<Maybe<NicheReviewsInsightsTrend>>>;
};

export type NicheCustomerReviewInsightsInput = {
  percentOfMentions: Scalars['Float'];
  verbatims?: Maybe<Array<Scalars['String']>>;
  percentOfMentionsChangeT180?: Maybe<Scalars['Float']>;
  trends?: Maybe<Array<Maybe<NicheReviewsInsightsTrendInput>>>;
};

export type NicheCustomerReviewStarRatingImpact = {
  __typename?: 'NicheCustomerReviewStarRatingImpact';
  starRatingImpactTop25PercentProducts?: Maybe<Scalars['Float']>;
  starRatingImpactAllProducts?: Maybe<Scalars['Float']>;
};

export type NicheCustomerReviewStarRatingImpactInput = {
  starRatingImpactTop25PercentProducts?: Maybe<Scalars['Float']>;
  starRatingImpactAllProducts?: Maybe<Scalars['Float']>;
};

export type NicheCustomerReviewTopicInsights = {
  __typename?: 'NicheCustomerReviewTopicInsights';
  topic?: Maybe<Scalars['String']>;
  percentOfMentions?: Maybe<Scalars['Float']>;
  verbatims?: Maybe<Array<Maybe<Scalars['String']>>>;
};

export type NicheCustomerReviewTopicInsightsInput = {
  topic?: Maybe<Scalars['String']>;
  percentOfMentions?: Maybe<Scalars['Float']>;
  verbatims?: Maybe<Array<Maybe<Scalars['String']>>>;
};

export type NicheFilter = {
  obfuscatedMarketplaceId: Scalars['String'];
  nicheIds?: Maybe<Array<Maybe<Scalars['String']>>>;
  browseFilter?: Maybe<BrowseFilter>;
  rangeFilters?: Maybe<Array<Maybe<RangeFilter>>>;
  multiSelectFilters?: Maybe<Array<Maybe<MultiSelectFilter>>>;
  searchTermsFilter?: Maybe<SearchTermsFilter>;
  asinId?: Maybe<Scalars['String']>;
};

export type NicheHit = {
  __typename?: 'NicheHit';
  nicheId: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  niche: Niche;
};

export type NicheInput = {
  nicheId: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
};

export type NicheMetricsIngestionInput = {
  nicheId: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  nicheTitle: Scalars['String'];
  referenceAsinImageUrl: Scalars['String'];
  currency: Currency;
  browsePath?: Maybe<BrowsePathInput>;
  nicheBrowsePath?: Maybe<Array<Maybe<BrowseNodeInput>>>;
  browsePathDepth?: Maybe<Scalars['Int']>;
  browseNodeIDs?: Maybe<Array<Scalars['String']>>;
  topSearchTermNames?: Maybe<Array<Maybe<Scalars['String']>>>;
  nicheSummary?: Maybe<NicheSummaryIngestionInput>;
  launchPotential?: Maybe<LaunchPotentialIngestionInput>;
};

export type NichePdrTopic = {
  __typename?: 'NichePDRTopic';
  name: Scalars['String'];
  subTopics?: Maybe<Array<Maybe<NichePdrTopic>>>;
  positiveReviewInsights?: Maybe<NicheCustomerReviewInsights>;
  negativeReviewInsights?: Maybe<NicheCustomerReviewInsights>;
  starRatingImpact?: Maybe<NicheCustomerReviewStarRatingImpact>;
  returnsInsights?: Maybe<NicheCustomerReturnsInsights>;
};

export type NichePdrTopicInput = {
  name: Scalars['String'];
  subTopics?: Maybe<Array<Maybe<NichePdrTopicInput>>>;
  positiveReviewInsights?: Maybe<NicheCustomerReviewInsightsInput>;
  negativeReviewInsights?: Maybe<NicheCustomerReviewInsightsInput>;
  starRatingImpact?: Maybe<NicheCustomerReviewStarRatingImpactInput>;
  returnsInsights?: Maybe<NicheCustomerReturnsInsightsInput>;
};

export type NichePdr = {
  __typename?: 'NichePdr';
  nicheId: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  nicheTitle: Scalars['String'];
  browseNodeIds?: Maybe<Array<Scalars['String']>>;
  referenceAsinImageUrl?: Maybe<Scalars['String']>;
  positiveCustomerReviewInsights?: Maybe<Array<Maybe<NicheCustomerReviewTopicInsights>>>;
  negativeCustomerReviewInsights?: Maybe<Array<Maybe<NicheCustomerReviewTopicInsights>>>;
  productStarRatingImpact?: Maybe<Array<Maybe<NicheProductStarRatingImpact>>>;
  pdrTopics?: Maybe<Array<Maybe<NichePdrTopic>>>;
  lastUpdatedTimeISO8601: Scalars['String'];
};

export type NichePdrInput = {
  nicheId: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  nicheTitle: Scalars['String'];
  browseNodeIds?: Maybe<Array<Scalars['String']>>;
  referenceAsinImageUrl?: Maybe<Scalars['String']>;
  positiveCustomerReviewInsights?: Maybe<Array<Maybe<NicheCustomerReviewTopicInsightsInput>>>;
  negativeCustomerReviewInsights?: Maybe<Array<Maybe<NicheCustomerReviewTopicInsightsInput>>>;
  productStarRatingImpact?: Maybe<Array<Maybe<NicheProductStarRatingImpactInput>>>;
  pdrTopics?: Maybe<Array<Maybe<NichePdrTopicInput>>>;
};

export type NicheProductStarRatingImpact = {
  __typename?: 'NicheProductStarRatingImpact';
  topic?: Maybe<Scalars['String']>;
  starRatingImpactTop25PercentProducts?: Maybe<Scalars['Float']>;
  starRatingImpactAllProducts?: Maybe<Scalars['Float']>;
};

export type NicheProductStarRatingImpactInput = {
  topic?: Maybe<Scalars['String']>;
  starRatingImpactTop25PercentProducts?: Maybe<Scalars['Float']>;
  starRatingImpactAllProducts?: Maybe<Scalars['Float']>;
};

export type NichePurchaseDriverFeatureInfo = {
  feature: Scalars['String'];
  impact: Scalars['Float'];
};

export type NichePurchaseDriverInfo = {
  __typename?: 'NichePurchaseDriverInfo';
  nicheId: Scalars['String'];
  positiveDrivers: Array<PurchaseDriver>;
  negativeDrivers: Array<PurchaseDriver>;
  lastUpdatedTimeISO8601: Scalars['String'];
};

export type NichePurchaseDriverIngestionInfo = {
  nicheId: Scalars['String'];
  nicheTitle: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  nicheImageUrl: Scalars['String'];
  averageUnitsSoldT360: Scalars['Float'];
  bestLeafNodes: Array<Scalars['String']>;
  positiveDrivers: Array<NichePurchaseDriverFeatureInfo>;
  negativeDrivers: Array<NichePurchaseDriverFeatureInfo>;
};

export type NichePurchaseDriverRecommendation = {
  __typename?: 'NichePurchaseDriverRecommendation';
  nicheId: Scalars['String'];
  nicheTitle: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  purchaseDriver: PurchaseDriver;
  nicheImageUrl: Scalars['String'];
};

export type NicheReturnsInsightsTrend = {
  __typename?: 'NicheReturnsInsightsTrend';
  datasetDate: Scalars['String'];
  percentOfMentions?: Maybe<Scalars['Float']>;
};

export type NicheReturnsInsightsTrendInput = {
  datasetDate: Scalars['String'];
  percentOfMentions?: Maybe<Scalars['Float']>;
};

export type NicheReviewsInsightsTrend = {
  __typename?: 'NicheReviewsInsightsTrend';
  datasetDate: Scalars['String'];
  percentOfMentionsAllProducts?: Maybe<Scalars['Float']>;
  percentOfMentionsTop25PercentProducts?: Maybe<Scalars['Float']>;
};

export type NicheReviewsInsightsTrendInput = {
  datasetDate: Scalars['String'];
  percentOfMentionsAllProducts?: Maybe<Scalars['Float']>;
  percentOfMentionsTop25PercentProducts?: Maybe<Scalars['Float']>;
};

export type NicheSummary = {
  __typename?: 'NicheSummary';
  searchVolumeT90?: Maybe<Scalars['String']>;
  searchVolumeT360?: Maybe<Scalars['String']>;
  searchVolumeGrowthT90?: Maybe<Scalars['String']>;
  searchVolumeGrowthT90LastWeek?: Maybe<Scalars['Float']>;
  searchVolumeGrowthT90Diff?: Maybe<Scalars['Float']>;
  searchVolumeGrowthT180?: Maybe<Scalars['Float']>;
  searchVolumeGrowthT180Trending?: Maybe<TrendingStatus>;
  searchVolumeGrowthT360?: Maybe<Scalars['String']>;
  searchVolumeGrowthT360Trending?: Maybe<TrendingStatus>;
  /** @deprecated Currently unused, consider minimumUnitsSoldT360 */
  minimumUnitsSoldT90?: Maybe<Scalars['String']>;
  /** @deprecated Currently unused, consider maximumUnitsSoldT360 */
  maximumUnitsSoldT90?: Maybe<Scalars['String']>;
  minimumUnitsSoldT360?: Maybe<Scalars['String']>;
  maximumUnitsSoldT360?: Maybe<Scalars['String']>;
  /** @deprecated Currently unused, consider minimumAverageUnitsSoldT180 */
  minimumAverageUnitsSoldT90?: Maybe<Scalars['Float']>;
  /** @deprecated Currently unused, consider maximumAverageUnitsSoldT180 */
  maximumAverageUnitsSoldT90?: Maybe<Scalars['Float']>;
  minimumAverageUnitsSoldT180?: Maybe<Scalars['Float']>;
  maximumAverageUnitsSoldT180?: Maybe<Scalars['Float']>;
  averageUnitsSoldT180Trending?: Maybe<TrendingStatus>;
  minimumAverageUnitsSoldT360?: Maybe<Scalars['Float']>;
  maximumAverageUnitsSoldT360?: Maybe<Scalars['Float']>;
  averageUnitsSoldT360Trending?: Maybe<TrendingStatus>;
  productCount?: Maybe<Scalars['String']>;
  avgPrice?: Maybe<Scalars['String']>;
  avgPriceT360?: Maybe<Scalars['Float']>;
  minimumPrice?: Maybe<Scalars['Float']>;
  maximumPrice?: Maybe<Scalars['Float']>;
  demand?: Maybe<Scalars['Float']>;
  salesPotentialScore?: Maybe<Scalars['Float']>;
  category?: Maybe<Scalars['String']>;
  nicheType?: Maybe<NicheType>;
  returnRateT360?: Maybe<Scalars['Float']>;
  adSpendPostLaunch90d?: Maybe<Scalars['Float']>;
  glanceViewPostLaunch90d?: Maybe<Scalars['Float']>;
  quantityShippedPostLaunch90d?: Maybe<Scalars['Float']>;
  purchaseConversionRatePostLaunch90d?: Maybe<Scalars['Float']>;
  totalFeesT365?: Maybe<Scalars['Float']>;
  totalFeesNonPeakT365?: Maybe<Scalars['Float']>;
  totalFeesPeakT365?: Maybe<Scalars['Float']>;
  amazonFeesT365?: Maybe<Scalars['Float']>;
  amazonFeesNonPeakT365?: Maybe<Scalars['Float']>;
  amazonFeesPeakT365?: Maybe<Scalars['Float']>;
  referralFeeT365?: Maybe<Scalars['Float']>;
  referralFeeNonPeakT365?: Maybe<Scalars['Float']>;
  referralFeePeakT365?: Maybe<Scalars['Float']>;
  variableClosingFeeT365?: Maybe<Scalars['Float']>;
  variableClosingFeeNonPeakT365?: Maybe<Scalars['Float']>;
  variableClosingFeePeakT365?: Maybe<Scalars['Float']>;
  fixedClosingFeeT365?: Maybe<Scalars['Float']>;
  fixedClosingFeeNonPeakT365?: Maybe<Scalars['Float']>;
  fixedClosingFeePeakT365?: Maybe<Scalars['Float']>;
  fulfillmentFeesT365?: Maybe<Scalars['Float']>;
  fulfillmentFeesNonPeakT365?: Maybe<Scalars['Float']>;
  fulfillmentFeesPeakT365?: Maybe<Scalars['Float']>;
  fbaFeeT365?: Maybe<Scalars['Float']>;
  fbaFeeNonPeakT365?: Maybe<Scalars['Float']>;
  fbaFeePeakT365?: Maybe<Scalars['Float']>;
  digitalServicesFeeT365?: Maybe<Scalars['Float']>;
  digitalServicesFeeNonPeakT365?: Maybe<Scalars['Float']>;
  digitalServicesFeePeakT365?: Maybe<Scalars['Float']>;
  storageFeesT365?: Maybe<Scalars['Float']>;
  storageFeesNonPeakT365?: Maybe<Scalars['Float']>;
  storageFeesPeakT365?: Maybe<Scalars['Float']>;
  monthlyStorageFeeT365?: Maybe<Scalars['Float']>;
  monthlyStorageFeeNonPeakT365?: Maybe<Scalars['Float']>;
  monthlyStorageFeePeakT365?: Maybe<Scalars['Float']>;
  longtermStorageFeeT365?: Maybe<Scalars['Float']>;
  longtermStorageFeeNonPeakT365?: Maybe<Scalars['Float']>;
  longtermStorageFeePeakT365?: Maybe<Scalars['Float']>;
  refundFeeT365?: Maybe<Scalars['Float']>;
  refundFeeNonPeakT365?: Maybe<Scalars['Float']>;
  refundFeePeakT365?: Maybe<Scalars['Float']>;
};

export type NicheSummaryIngestionInput = {
  searchVolumeT90?: Maybe<Scalars['String']>;
  searchVolumeT360?: Maybe<Scalars['String']>;
  searchVolumeGrowthT90?: Maybe<Scalars['String']>;
  searchVolumeGrowthT90LastWeek?: Maybe<Scalars['Float']>;
  searchVolumeGrowthT180?: Maybe<Scalars['Float']>;
  searchVolumeGrowthT180LastWeek?: Maybe<Scalars['Float']>;
  searchVolumeGrowthT360?: Maybe<Scalars['String']>;
  searchVolumeGrowthT360LastWeek?: Maybe<Scalars['Float']>;
  unitsSoldT90?: Maybe<Scalars['String']>;
  unitsSoldT360?: Maybe<Scalars['String']>;
  averageUnitsSoldT90?: Maybe<Scalars['Float']>;
  averageUnitsSoldT180?: Maybe<Scalars['Float']>;
  averageUnitsSoldT180LastWeek?: Maybe<Scalars['Float']>;
  averageUnitsSoldT360?: Maybe<Scalars['Float']>;
  averageUnitsSoldT360LastWeek?: Maybe<Scalars['Float']>;
  productCount?: Maybe<Scalars['String']>;
  avgPrice?: Maybe<Scalars['String']>;
  avgPriceT360?: Maybe<Scalars['Float']>;
  minimumPrice?: Maybe<Scalars['Float']>;
  maximumPrice?: Maybe<Scalars['Float']>;
  demand?: Maybe<Scalars['Float']>;
  salesPotentialScore?: Maybe<Scalars['Float']>;
  category?: Maybe<Scalars['String']>;
  nicheType?: Maybe<NicheType>;
  returnRateT360?: Maybe<Scalars['Float']>;
  adSpendPostLaunch90d?: Maybe<Scalars['Float']>;
  glanceViewPostLaunch90d?: Maybe<Scalars['Float']>;
  quantityShippedPostLaunch90d?: Maybe<Scalars['Float']>;
  purchaseConversionRatePostLaunch90d?: Maybe<Scalars['Float']>;
  totalFeesT365?: Maybe<Scalars['Float']>;
  totalFeesNonPeakT365?: Maybe<Scalars['Float']>;
  totalFeesPeakT365?: Maybe<Scalars['Float']>;
  amazonFeesT365?: Maybe<Scalars['Float']>;
  amazonFeesNonPeakT365?: Maybe<Scalars['Float']>;
  amazonFeesPeakT365?: Maybe<Scalars['Float']>;
  referralFeeT365?: Maybe<Scalars['Float']>;
  referralFeeNonPeakT365?: Maybe<Scalars['Float']>;
  referralFeePeakT365?: Maybe<Scalars['Float']>;
  variableClosingFeeT365?: Maybe<Scalars['Float']>;
  variableClosingFeeNonPeakT365?: Maybe<Scalars['Float']>;
  variableClosingFeePeakT365?: Maybe<Scalars['Float']>;
  fixedClosingFeeT365?: Maybe<Scalars['Float']>;
  fixedClosingFeeNonPeakT365?: Maybe<Scalars['Float']>;
  fixedClosingFeePeakT365?: Maybe<Scalars['Float']>;
  fulfillmentFeesT365?: Maybe<Scalars['Float']>;
  fulfillmentFeesNonPeakT365?: Maybe<Scalars['Float']>;
  fulfillmentFeesPeakT365?: Maybe<Scalars['Float']>;
  fbaFeeT365?: Maybe<Scalars['Float']>;
  fbaFeeNonPeakT365?: Maybe<Scalars['Float']>;
  fbaFeePeakT365?: Maybe<Scalars['Float']>;
  digitalServicesFeeT365?: Maybe<Scalars['Float']>;
  digitalServicesFeeNonPeakT365?: Maybe<Scalars['Float']>;
  digitalServicesFeePeakT365?: Maybe<Scalars['Float']>;
  storageFeesT365?: Maybe<Scalars['Float']>;
  storageFeesNonPeakT365?: Maybe<Scalars['Float']>;
  storageFeesPeakT365?: Maybe<Scalars['Float']>;
  monthlyStorageFeeT365?: Maybe<Scalars['Float']>;
  monthlyStorageFeeNonPeakT365?: Maybe<Scalars['Float']>;
  monthlyStorageFeePeakT365?: Maybe<Scalars['Float']>;
  longtermStorageFeeT365?: Maybe<Scalars['Float']>;
  longtermStorageFeeNonPeakT365?: Maybe<Scalars['Float']>;
  longtermStorageFeePeakT365?: Maybe<Scalars['Float']>;
  refundFeeT365?: Maybe<Scalars['Float']>;
  refundFeeNonPeakT365?: Maybe<Scalars['Float']>;
  refundFeePeakT365?: Maybe<Scalars['Float']>;
};

export const NicheType = {
  Niche: 'NICHE',
  Category: 'CATEGORY'
} as const;

export type NicheType = typeof NicheType[keyof typeof NicheType];
export const PdrMetric = {
  MostNegativeMentions: 'MOST_NEGATIVE_MENTIONS'
} as const;

export type PdrMetric = typeof PdrMetric[keyof typeof PdrMetric];
export type ProductInfo = {
  __typename?: 'ProductInfo';
  asin: Scalars['String'];
  asinTitle: Scalars['String'];
  asinImageUrl: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
};

export type ProductInfoInput = {
  asin: Scalars['String'];
  asinTitle: Scalars['String'];
  asinImageUrl: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
};

export type ProductStarRatingImpact = {
  __typename?: 'ProductStarRatingImpact';
  topic: Scalars['String'];
  starRatingImpact?: Maybe<Scalars['Float']>;
  starRatingImpactTop25PercentProducts?: Maybe<Scalars['Float']>;
  starRatingImpactAllProducts?: Maybe<Scalars['Float']>;
};

export type ProductStarRatingImpactInput = {
  topic: Scalars['String'];
  starRatingImpact?: Maybe<Scalars['Float']>;
  starRatingImpactTop25PercentProducts?: Maybe<Scalars['Float']>;
  starRatingImpactAllProducts?: Maybe<Scalars['Float']>;
};

export type PurchaseDriver = {
  __typename?: 'PurchaseDriver';
  feature: Scalars['String'];
  impact: Scalars['Float'];
};

export type PurchaseIntent = {
  __typename?: 'PurchaseIntent';
  id: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  title: Scalars['String'];
  tags: Array<PurchaseIntentTag>;
  browseNodeIds: Array<Scalars['String']>;
  metrics: PurchaseIntentMetrics;
};

export type PurchaseIntentIngestionInput = {
  id: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  title: Scalars['String'];
  tags: Array<PurchaseIntentTag>;
  browseNodeIds: Array<Scalars['String']>;
  metrics: PurchaseIntentMetricsInput;
};

export type PurchaseIntentInput = {
  id: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
};

export type PurchaseIntentMetrics = {
  __typename?: 'PurchaseIntentMetrics';
  annualizedEntitlement?: Maybe<Scalars['Float']>;
  annualizedEntitlementT30?: Maybe<Scalars['Float']>;
  topKeywordsT7?: Maybe<Array<Scalars['String']>>;
  topKeywordsT30?: Maybe<Array<Scalars['String']>>;
  keywordCountT7?: Maybe<Scalars['Int']>;
  keywordCountT30?: Maybe<Scalars['Int']>;
  clickCountT30?: Maybe<Scalars['Int']>;
  impressionCountT30?: Maybe<Scalars['Int']>;
  purchaseRateT30?: Maybe<Scalars['Float']>;
  searchVolumeT30?: Maybe<Scalars['Int']>;
  datasetDate?: Maybe<Scalars['String']>;
};

export type PurchaseIntentMetricsInput = {
  annualizedEntitlement?: Maybe<Scalars['Float']>;
  annualizedEntitlementT30?: Maybe<Scalars['Float']>;
  topKeywordsT7?: Maybe<Array<Scalars['String']>>;
  topKeywordsT30?: Maybe<Array<Scalars['String']>>;
  keywordCountT7?: Maybe<Scalars['Int']>;
  keywordCountT30?: Maybe<Scalars['Int']>;
  clickCountT30?: Maybe<Scalars['Int']>;
  impressionCountT30?: Maybe<Scalars['Int']>;
  purchaseRateT30?: Maybe<Scalars['Float']>;
  searchVolumeT30?: Maybe<Scalars['Int']>;
  datasetDate?: Maybe<Scalars['String']>;
};

export const PurchaseIntentTag = {
  Unmet: 'UNMET'
} as const;

export type PurchaseIntentTag = typeof PurchaseIntentTag[keyof typeof PurchaseIntentTag];
export type Query = {
  __typename?: 'Query';
  isHealthy: HealthCheckResponse;
  getStats: GetStatsResponse;
  userContext: UserContext;
  niche: Niche;
  niches: Array<Maybe<Niche>>;
  topPerformanceNiches: Array<Maybe<Niche>>;
  trendingNiches: Array<Maybe<Niche>>;
  trendingNichesByPdrMetrics: Array<Maybe<NichePdr>>;
  axAsins: Array<AxAsinMetrics>;
  axSearch: AxSearchResults;
  axAsinDataAddp: AxAsinMetrics;
  axAsinTrendsAndPdrAddp: AxAsinTrendsAndPdrAddp;
  axLatestIngestionDateInfo: AxLatestCompletedIngestionDate;
  asinNicheMetricsAddp: Array<AsinNicheMetric>;
  searchNiches?: Maybe<SearchNicheResponse>;
  merchantInfo: MerchantInfo;
  merchantInfoByPartnerId: Array<Maybe<MerchantInfo>>;
  searchTermMetrics: Array<Maybe<SearchTermMetrics>>;
  asinMetrics: Array<Maybe<AsinMetrics>>;
  browseTreeChildren: Array<Maybe<BrowseNode>>;
  trendsMetrics: Array<Maybe<TrendsMetrics>>;
  lendingOfferDetails: GetLendingOfferDetailsResponse;
  nichePdr?: Maybe<NichePdr>;
  nichePurchaseDriverRecommendations: Array<NichePurchaseDriverRecommendation>;
  nichePurchaseDrivers?: Maybe<NichePurchaseDriverInfo>;
  searchPurchaseIntents: SearchPurchaseIntentsResponse;
  purchaseIntent: PurchaseIntent;
  userSavedItems: UserSavedItemsResponse;
};


export type QueryNicheArgs = {
  request: NicheInput;
};


export type QueryNichesArgs = {
  filter: NicheFilter;
  useNewQuery?: Maybe<Scalars['Boolean']>;
  searchImprovementsEnabled?: Maybe<Scalars['Boolean']>;
};


export type QueryTopPerformanceNichesArgs = {
  obfuscatedMarketplaceId: Scalars['String'];
  partnerAccountId?: Maybe<Scalars['String']>;
  useT180MetricsQuery?: Maybe<Scalars['Boolean']>;
};


export type QueryTrendingNichesArgs = {
  obfuscatedMarketplaceId: Scalars['String'];
  filter: TrendingFilter;
  partnerAccountId?: Maybe<Scalars['String']>;
};


export type QueryTrendingNichesByPdrMetricsArgs = {
  obfuscatedMarketplaceId: Scalars['String'];
  filter: TrendingNichePdrFilter;
  partnerAccountId?: Maybe<Scalars['String']>;
};


export type QueryAxAsinsArgs = {
  filter: AxAsinFilter;
};


export type QueryAxSearchArgs = {
  searchText: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  pageSize?: Maybe<Scalars['Int']>;
};


export type QueryAxAsinDataAddpArgs = {
  request: AxAsinDataAddpInput;
};


export type QueryAxAsinTrendsAndPdrAddpArgs = {
  request: AxAsinDataAddpInput;
};


export type QueryAsinNicheMetricsAddpArgs = {
  request: AxAsinDataAddpInput;
};


export type QuerySearchNichesArgs = {
  request?: Maybe<SearchNicheRequest>;
};


export type QueryMerchantInfoArgs = {
  request: MerchantInfoRequest;
};


export type QueryMerchantInfoByPartnerIdArgs = {
  obfuscatedMarketplaceId: Scalars['String'];
  partnerAccountId?: Maybe<Scalars['String']>;
};


export type QuerySearchTermMetricsArgs = {
  request: NicheInput;
};


export type QueryAsinMetricsArgs = {
  request: NicheInput;
};


export type QueryBrowseTreeChildrenArgs = {
  browseNodeId?: Maybe<Scalars['String']>;
  obfuscatedMarketplaceId: Scalars['String'];
};


export type QueryTrendsMetricsArgs = {
  request: NicheInput;
};


export type QueryLendingOfferDetailsArgs = {
  obfuscatedMarketplaceId: Scalars['String'];
  partnerAccountId?: Maybe<Scalars['String']>;
};


export type QueryNichePdrArgs = {
  request?: Maybe<NicheInput>;
};


export type QueryNichePurchaseDriverRecommendationsArgs = {
  obfuscatedMarketplaceId: Scalars['String'];
  partnerAccountId?: Maybe<Scalars['String']>;
};


export type QueryNichePurchaseDriversArgs = {
  request: NicheInput;
};


export type QuerySearchPurchaseIntentsArgs = {
  request: SearchPurchaseIntentsRequest;
};


export type QueryPurchaseIntentArgs = {
  request: PurchaseIntentInput;
};


export type QueryUserSavedItemsArgs = {
  input: UserSavedItemsInput;
};

export type RangeFilter = {
  metric: Metric;
  min?: Maybe<Scalars['Float']>;
  max?: Maybe<Scalars['Float']>;
};

export type SaveUserItemInput = {
  id: Scalars['String'];
  itemTitle: Scalars['String'];
  itemType: ItemType;
  obfuscatedMarketplaceId: Scalars['String'];
  top3Keywords?: Maybe<Array<Scalars['String']>>;
  top3Asins?: Maybe<Array<Scalars['String']>>;
};

export const SaveUserItemsErrorType = {
  AsinCapacityExceeded: 'ASIN_CAPACITY_EXCEEDED',
  GenericError: 'GENERIC_ERROR',
  InvalidInputData: 'INVALID_INPUT_DATA',
  NicheCapacityExceeded: 'NICHE_CAPACITY_EXCEEDED',
  UnsupportedMarketplace: 'UNSUPPORTED_MARKETPLACE'
} as const;

export type SaveUserItemsErrorType = typeof SaveUserItemsErrorType[keyof typeof SaveUserItemsErrorType];
export type SaveUserItemsInput = {
  items: Array<SaveUserItemInput>;
};

export type SaveUserItemsResponse = {
  __typename?: 'SaveUserItemsResponse';
  validationFailed: Scalars['Boolean'];
  validationErrorType?: Maybe<SaveUserItemsErrorType>;
};

export type SearchHit = {
  __typename?: 'SearchHit';
  searchTerm: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  nicheHits?: Maybe<Array<Maybe<NicheHit>>>;
};

export type SearchNicheRequest = {
  searchTerms?: Maybe<Array<Scalars['String']>>;
  partialSearchTerm?: Maybe<Scalars['String']>;
  obfuscatedMarketplaceId?: Maybe<Scalars['String']>;
  /**
   * if not provided, page size would be kept 100
   * (this no. should not be treated as source of truth, visit pkg com.amazon.opportunityexplorerservice.dsl.impl for val)
   */
  pageSize?: Maybe<Scalars['Int']>;
  /**
   * Defaults to 0, if not provided
   * (this no. should not be treated as source of truth, visit pkg com.amazon.opportunityexplorerservice.dsl.impl for val)
   */
  fromOffset?: Maybe<Scalars['Int']>;
};

export type SearchNicheResponse = {
  __typename?: 'SearchNicheResponse';
  hits?: Maybe<Array<SearchHit>>;
  totalHits?: Maybe<Scalars['Int']>;
  nextOffset?: Maybe<Scalars['Int']>;
};

export type SearchPurchaseIntentsRequest = {
  obfuscatedMarketplaceId: Scalars['String'];
  browseFilter?: Maybe<Array<Maybe<BrowseFilter>>>;
  rangeFilters?: Maybe<Array<Maybe<RangeFilter>>>;
  tagFilters?: Maybe<Array<Maybe<PurchaseIntentTag>>>;
  searchTermsFilter?: Maybe<SearchTermsFilter>;
};

export type SearchPurchaseIntentsResponse = {
  __typename?: 'SearchPurchaseIntentsResponse';
  purchaseIntents: Array<Maybe<PurchaseIntent>>;
};

export type SearchTermMetrics = {
  __typename?: 'SearchTermMetrics';
  searchTermId: Scalars['String'];
  searchTerm: Scalars['String'];
  /** @deprecated Currently unused, consider searchConversionRateT360 */
  searchConversionRate: Scalars['String'];
  searchConversionRateT360?: Maybe<Scalars['Float']>;
  /** @deprecated Currently unused, consider searchVolumeT360 */
  searchVolumeT90: Scalars['String'];
  searchVolumeQoq: Scalars['String'];
  /** @deprecated Currently unused, consider searchVolumeQoq */
  searchVolumeYoy: Scalars['String'];
  searchVolumeT360?: Maybe<Scalars['Float']>;
  searchVolumeGrowthT180?: Maybe<Scalars['Float']>;
  /** @deprecated Currently unused, consider searchVolumeGrowthT180 */
  searchVolumeGrowthT360Yoy?: Maybe<Scalars['Float']>;
  niches: Array<Niche>;
  searchTermNiche?: Maybe<SearchTermNiche>;
  clickShare?: Maybe<Scalars['String']>;
  /** @deprecated Currently unused, consider clickShare */
  clickShareT360?: Maybe<Scalars['Float']>;
  topClickedProducts?: Maybe<Array<Maybe<ProductInfo>>>;
  lastUpdatedTimeISO8601: Scalars['String'];
  isNicheTitle: Scalars['Boolean'];
};

export type SearchTermMetricsIngestionInput = {
  searchTermId: Scalars['String'];
  searchTerm: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  searchConversionRate: Scalars['String'];
  searchConversionRateT360?: Maybe<Scalars['Float']>;
  searchVolumeT90: Scalars['String'];
  searchVolumeQoq: Scalars['String'];
  searchVolumeYoy: Scalars['String'];
  searchVolumeT360?: Maybe<Scalars['Float']>;
  searchVolumeGrowthT180?: Maybe<Scalars['Float']>;
  searchVolumeGrowthT360Yoy?: Maybe<Scalars['Float']>;
  niches: Array<NicheInput>;
  searchTermNiche?: Maybe<SearchTermNicheInput>;
  clickShare?: Maybe<Scalars['String']>;
  clickShareT360?: Maybe<Scalars['Float']>;
  topClickedProducts?: Maybe<Array<Maybe<ProductInfoInput>>>;
  isNicheTitle: Scalars['Boolean'];
};

export type SearchTermNiche = {
  __typename?: 'SearchTermNiche';
  nicheId: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  nicheTitle: Scalars['String'];
};

export type SearchTermNicheInput = {
  nicheId: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  nicheTitle: Scalars['String'];
};

export type SearchTerms = {
  __typename?: 'SearchTerms';
  searchTermId: Scalars['String'];
  searchTerm: Scalars['String'];
};

export type SearchTermsFilter = {
  searchInput: Scalars['String'];
};

export type SearchTermsInput = {
  searchTermId: Scalars['String'];
  searchTerm: Scalars['String'];
};

export type SetupTestingIndexRequest = {
  ingestionType: IngestionType;
  /**
   * This optional attribute, if specified, creates a separate index for each given date and assigns the ingestion type's
   * alias to each created index.
   */
  indexDates?: Maybe<Array<Maybe<Scalars['String']>>>;
};

export type SetupTestingIndexResponse = {
  __typename?: 'SetupTestingIndexResponse';
  failure: Scalars['Boolean'];
};

export type Stats = {
  __typename?: 'Stats';
  currentValue?: Maybe<Scalars['String']>;
  yoy?: Maybe<Scalars['String']>;
  qoq?: Maybe<Scalars['String']>;
};

export type StatsInput = {
  value?: Maybe<Scalars['String']>;
  yoy?: Maybe<Scalars['String']>;
  qoq?: Maybe<Scalars['String']>;
};

export type TrendingFilter = {
  trendingType: TrendingType;
  metric: Metric;
  sizeOfReults: Scalars['Int'];
};

export type TrendingNichePdrFilter = {
  trendingType: TrendingType;
  pdrMetric: PdrMetric;
  sizeOfResults: Scalars['Int'];
};

export const TrendingStatus = {
  Upward: 'UPWARD',
  Downward: 'DOWNWARD',
  Invalid: 'INVALID'
} as const;

export type TrendingStatus = typeof TrendingStatus[keyof typeof TrendingStatus];
export const TrendingType = {
  Top: 'TOP',
  Down: 'DOWN'
} as const;

export type TrendingType = typeof TrendingType[keyof typeof TrendingType];
export type TrendsMetrics = {
  __typename?: 'TrendsMetrics';
  nicheId: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  datasetDate: Scalars['String'];
  searchVolumeT7?: Maybe<Scalars['Int']>;
  /** @deprecated Use productCountT7 instead */
  productCount?: Maybe<Scalars['Int']>;
  productCountT90?: Maybe<Scalars['Int']>;
  /** @deprecated Use avgSellingPriceT7 instead */
  averagePriceT7?: Maybe<Scalars['Float']>;
  avgSellingPriceT7?: Maybe<Scalars['Float']>;
  searchConversionRateT7?: Maybe<Scalars['Float']>;
  /** @deprecated Use sellingPartnerCountT7 instead */
  sellingPartnerCount?: Maybe<Scalars['Float']>;
  sellingPartnerCountT7?: Maybe<Scalars['Int']>;
  /** @deprecated Use brandCountT7 instead */
  brandCount?: Maybe<Scalars['Int']>;
  brandCountT7?: Maybe<Scalars['Int']>;
  lastUpdatedTimeISO8601: Scalars['String'];
  totalClicksT7?: Maybe<Scalars['Int']>;
  primeProductCountT7?: Maybe<Scalars['Int']>;
  sponsoredProductCountT7?: Maybe<Scalars['Int']>;
  avgOosRateT7?: Maybe<Scalars['Float']>;
  newProductCountT90?: Maybe<Scalars['Int']>;
  successLaunchProductCountT90?: Maybe<Scalars['Int']>;
  avgProductAgeInDays?: Maybe<Scalars['Float']>;
  avgRatingsOfProducts?: Maybe<Scalars['Float']>;
  avgReviewCountOfProducts?: Maybe<Scalars['Float']>;
  avgBestSellersRank?: Maybe<Scalars['Float']>;
  top5ProductsClickShareT7?: Maybe<Scalars['Float']>;
  top20ProductsClickShareT7?: Maybe<Scalars['Float']>;
  top5BrandClickShareT7?: Maybe<Scalars['Float']>;
  top20BrandClickShareT7?: Maybe<Scalars['Float']>;
  avgBrandAgeInDays?: Maybe<Scalars['Float']>;
  avgSellingPartnerAgeInDays?: Maybe<Scalars['Float']>;
};

export type TrendsMetricsIngestionInput = {
  nicheId: Scalars['String'];
  obfuscatedMarketplaceId: Scalars['String'];
  datasetDate: Scalars['String'];
  searchVolumeT7: Scalars['Int'];
  productCount?: Maybe<Scalars['Int']>;
  productCountT90?: Maybe<Scalars['Int']>;
  averagePriceT7?: Maybe<Scalars['Float']>;
  avgSellingPriceT7?: Maybe<Scalars['Float']>;
  searchConversionRateT7: Scalars['Float'];
  sellingPartnerCount?: Maybe<Scalars['Float']>;
  sellingPartnerCountT7?: Maybe<Scalars['Int']>;
  brandCount?: Maybe<Scalars['Int']>;
  brandCountT7?: Maybe<Scalars['Int']>;
  totalClicksT7?: Maybe<Scalars['Int']>;
  primeProductCountT7?: Maybe<Scalars['Int']>;
  sponsoredProductCountT7?: Maybe<Scalars['Int']>;
  avgOosRateT7?: Maybe<Scalars['Float']>;
  newProductCountT90?: Maybe<Scalars['Int']>;
  successLaunchProductCountT90?: Maybe<Scalars['Int']>;
  avgProductAgeInDays?: Maybe<Scalars['Float']>;
  avgRatingsOfProducts?: Maybe<Scalars['Float']>;
  avgReviewCountOfProducts?: Maybe<Scalars['Float']>;
  avgBestSellersRank?: Maybe<Scalars['Float']>;
  top5ProductsClickShareT7?: Maybe<Scalars['Float']>;
  top20ProductsClickShareT7?: Maybe<Scalars['Float']>;
  top5BrandClickShareT7?: Maybe<Scalars['Float']>;
  top20BrandClickShareT7?: Maybe<Scalars['Float']>;
  avgBrandAgeInDays?: Maybe<Scalars['Float']>;
  avgSellingPartnerAgeInDays?: Maybe<Scalars['Float']>;
};

export const User = {
  System: 'SYSTEM',
  Customer: 'CUSTOMER',
  AmznUser: 'AMZN_USER'
} as const;

export type User = typeof User[keyof typeof User];
export type UserContext = {
  __typename?: 'UserContext';
  partnerAccountId?: Maybe<Scalars['String']>;
  obfuscatedCustomerId?: Maybe<Scalars['String']>;
  monsSessionId?: Maybe<Scalars['String']>;
  monsSite?: Maybe<Scalars['String']>;
  antiCsrfToken?: Maybe<Scalars['String']>;
  marketplaceSelection?: Maybe<Scalars['String']>;
  merchantId?: Maybe<Scalars['String']>;
  requestId?: Maybe<Scalars['String']>;
  rights?: Maybe<Array<Maybe<Scalars['String']>>>;
};

export type UserSavedAsinData = {
  __typename?: 'UserSavedAsinData';
  asinId: Scalars['String'];
  asinTitle: Scalars['String'];
  savedDateISO8601: Scalars['String'];
};

export type UserSavedData = UserSavedNicheData | UserSavedAsinData;

export type UserSavedItemsInput = {
  obfuscatedMarketplaceId: Scalars['String'];
};

export type UserSavedItemsResponse = {
  __typename?: 'UserSavedItemsResponse';
  items: Array<Maybe<UserSavedData>>;
};

export type UserSavedNicheData = {
  __typename?: 'UserSavedNicheData';
  nicheId: Scalars['String'];
  nicheTitle: Scalars['String'];
  top3Keywords: Array<Maybe<Scalars['String']>>;
  top3Asins: Array<Maybe<Scalars['String']>>;
  savedDateISO8601: Scalars['String'];
};

export type AxGetAsinDataAddpQueryVariables = Exact<{
  axAsinDataAddpInput: AxAsinDataAddpInput;
}>;


export type AxGetAsinDataAddpQuery = (
  { __typename?: 'Query' }
  & { axAsinDataAddp: (
    { __typename?: 'AxAsinMetrics' }
    & Pick<AxAsinMetrics, 'obfuscatedMarketplaceId' | 'asin' | 'parentAsin' | 'productName' | 'asinImageUrl' | 'currency' | 'brand' | 'category' | 'launchDate' | 'asinAge' | 'averageSellingPriceT90' | 'averageSellingPriceT360' | 'totalReviews' | 'averageCustomerRating' | 'averageBestSellersRanking' | 'totalOfferDepthT90' | 'leafNodeCategory' | 'pageViewsT7' | 'length' | 'weight' | 'height' | 'breadth' | 'weightUom' | 'dimensionalUom' | 'productSizeTier' | 'newOfferMinPriceT90' | 'newOfferMaxPriceT90' | 'newOfferAvgDepthT90' | 'clickCountT360' | 'purchasedClicksT360' | 'clickCountT30' | 'clickCountPrevT30' | 'clickCountT90' | 'clickCountPrevT90' | 'clickCountMom' | 'clickCountQoq' | 'primeRate' | 'productType' | 'productTypeId' | 'glProductGroup' | 'glProductGroupDesc' | 'fbaFeeT360' | 'referralFeeT360' | 'lastUpdated'>
    & { browsePathFromLevel1?: Maybe<Array<Maybe<(
      { __typename?: 'AxBrowsePathType' }
      & Pick<AxBrowsePathType, 'browseNodeId' | 'browseNodeName'>
    )>>>, bestSellersRanking?: Maybe<Array<Maybe<(
      { __typename?: 'AxBestSellersRankingType' }
      & Pick<AxBestSellersRankingType, 'category' | 'rank'>
    )>>> }
  ), asinNicheMetricsAddp: Array<(
    { __typename?: 'AsinNicheMetric' }
    & Pick<AsinNicheMetric, 'nicheId' | 'obfuscatedMarketplaceId' | 'clickCount' | 'clickShareT90' | 'clickCountPercentageT90' | 'searchVolumeGrowthT90'>
    & { topSearchTerms?: Maybe<Array<Maybe<(
      { __typename?: 'SearchTerms' }
      & Pick<SearchTerms, 'searchTermId' | 'searchTerm'>
    )>>>, niche?: Maybe<(
      { __typename?: 'Niche' }
      & Pick<Niche, 'nicheTitle' | 'referenceAsinImageUrl'>
      & { nicheSummary: (
        { __typename?: 'NicheSummary' }
        & Pick<NicheSummary, 'searchVolumeT90' | 'searchVolumeGrowthT90' | 'nicheType' | 'category'>
      ) }
    )> }
  )>, axAsinTrendsAndPdrAddp: (
    { __typename?: 'AxAsinTrendsAndPdrAddp' }
    & Pick<AxAsinTrendsAndPdrAddp, 'lastUpdatedTimeISO8601'>
    & { asinTrends?: Maybe<Array<Maybe<(
      { __typename?: 'AxAsinTrends' }
      & Pick<AxAsinTrends, 'asin' | 'obfuscatedMarketplaceId' | 'datasetDate' | 'clickCountT7' | 'averagePriceT7' | 'totalOfferDepthT7' | 'reviewCount' | 'reviewRating' | 'bestSellerRanking'>
    )>>>, positiveCustomerReviewInsights?: Maybe<Array<Maybe<(
      { __typename?: 'AsinCustomerReviewTopicInsights' }
      & Pick<AsinCustomerReviewTopicInsights, 'topic' | 'noOfMentions' | 'verbatims'>
    )>>>, negativeCustomerReviewInsights?: Maybe<Array<Maybe<(
      { __typename?: 'AsinCustomerReviewTopicInsights' }
      & Pick<AsinCustomerReviewTopicInsights, 'topic' | 'noOfMentions' | 'verbatims'>
    )>>>, productStarRatingImpact?: Maybe<Array<Maybe<(
      { __typename?: 'AsinProductStarRatingImpact' }
      & Pick<AsinProductStarRatingImpact, 'topic' | 'starRatingImpact'>
    )>>>, pdrTopics?: Maybe<Array<Maybe<(
      { __typename?: 'AsinPDRTopic' }
      & Pick<AsinPdrTopic, 'name'>
      & { positiveReviewInsights?: Maybe<(
        { __typename?: 'AsinCustomerReviewInsights' }
        & Pick<AsinCustomerReviewInsights, 'noOfMentions' | 'percentOfMentions' | 'noOfMentionsParentAsin' | 'percentOfMentionsParentAsin' | 'percentOfMentionsCategoryNiche' | 'verbatims'>
        & { childAsinsWithMostMentions?: Maybe<(
          { __typename?: 'ChildAsinsWithMentions' }
          & Pick<ChildAsinsWithMentions, 'asins' | 'noOfMentions'>
        )>, childAsinsWithLeastMentions?: Maybe<(
          { __typename?: 'ChildAsinsWithMentions' }
          & Pick<ChildAsinsWithMentions, 'asins' | 'noOfMentions'>
        )>, trends?: Maybe<Array<Maybe<(
          { __typename?: 'AsinReviewsInsightsTrend' }
          & Pick<AsinReviewsInsightsTrend, 'datasetDate' | 'percentOfMentions' | 'percentOfMentionsParentAsin' | 'percentOfMentionsCategoryNiche'>
        )>>> }
      )>, negativeReviewInsights?: Maybe<(
        { __typename?: 'AsinCustomerReviewInsights' }
        & Pick<AsinCustomerReviewInsights, 'noOfMentions' | 'percentOfMentions' | 'noOfMentionsParentAsin' | 'percentOfMentionsParentAsin' | 'percentOfMentionsCategoryNiche' | 'verbatims'>
        & { childAsinsWithMostMentions?: Maybe<(
          { __typename?: 'ChildAsinsWithMentions' }
          & Pick<ChildAsinsWithMentions, 'asins' | 'noOfMentions'>
        )>, childAsinsWithLeastMentions?: Maybe<(
          { __typename?: 'ChildAsinsWithMentions' }
          & Pick<ChildAsinsWithMentions, 'asins' | 'noOfMentions'>
        )>, trends?: Maybe<Array<Maybe<(
          { __typename?: 'AsinReviewsInsightsTrend' }
          & Pick<AsinReviewsInsightsTrend, 'datasetDate' | 'percentOfMentions' | 'percentOfMentionsParentAsin' | 'percentOfMentionsCategoryNiche'>
        )>>> }
      )>, starRatingImpact?: Maybe<(
        { __typename?: 'AsinCustomerReviewStarRatingImpact' }
        & Pick<AsinCustomerReviewStarRatingImpact, 'starRatingImpactAsin' | 'starRatingImpactParentAsin' | 'starRatingImpactCategoryNiche'>
      )>, subTopics?: Maybe<Array<Maybe<(
        { __typename?: 'AsinPDRTopic' }
        & Pick<AsinPdrTopic, 'name'>
        & { positiveReviewInsights?: Maybe<(
          { __typename?: 'AsinCustomerReviewInsights' }
          & Pick<AsinCustomerReviewInsights, 'noOfMentions' | 'percentOfMentions' | 'verbatims'>
        )>, negativeReviewInsights?: Maybe<(
          { __typename?: 'AsinCustomerReviewInsights' }
          & Pick<AsinCustomerReviewInsights, 'noOfMentions' | 'percentOfMentions' | 'verbatims'>
        )> }
      )>>> }
    )>>> }
  ) }
);

export type AxGetAsinsQueryVariables = Exact<{
  filter: AxAsinFilter;
}>;


export type AxGetAsinsQuery = (
  { __typename?: 'Query' }
  & { axAsins: Array<(
    { __typename?: 'AxAsinMetrics' }
    & Pick<AxAsinMetrics, 'obfuscatedMarketplaceId' | 'asin' | 'productName' | 'asinImageUrl' | 'currency' | 'brand' | 'category' | 'launchDate' | 'clickCount' | 'clickCountT360' | 'averageSellingPriceT90' | 'averageSellingPriceT360' | 'totalReviews' | 'averageCustomerRating' | 'averageBestSellersRanking' | 'totalOfferDepthT90' | 'newOfferAvgDepthT90' | 'pageViewsT7' | 'pageViewsT7StartDate' | 'pageViewsT7EndDate' | 'pageViewsLatest' | 'pageViewsLatestDate' | 'isExactMatch'>
  )> }
);

export type AxGetAsinsIntegQueryVariables = Exact<{
  filter: AxAsinFilter;
}>;


export type AxGetAsinsIntegQuery = (
  { __typename?: 'Query' }
  & { axAsins: Array<(
    { __typename?: 'AxAsinMetrics' }
    & Pick<AxAsinMetrics, 'obfuscatedMarketplaceId' | 'asin' | 'productName' | 'asinImageUrl' | 'currency' | 'brand' | 'category' | 'launchDate' | 'clickCount' | 'clickCountT360' | 'averageSellingPriceT90' | 'averageSellingPriceT360' | 'totalReviews' | 'averageCustomerRating' | 'averageBestSellersRanking' | 'totalOfferDepthT90' | 'newOfferAvgDepthT90' | 'pageViewsT7' | 'pageViewsT7StartDate' | 'pageViewsT7EndDate' | 'pageViewsLatest' | 'pageViewsLatestDate' | 'isExactMatch'>
  )> }
);

export type GetAxLatestIngestionDateQueryVariables = Exact<{ [key: string]: never; }>;


export type GetAxLatestIngestionDateQuery = (
  { __typename?: 'Query' }
  & { axLatestIngestionDateInfo: (
    { __typename?: 'AxLatestCompletedIngestionDate' }
    & Pick<AxLatestCompletedIngestionDate, 'latestDailyIngestionDate'>
  ) }
);

export type AxSearchQueryQueryVariables = Exact<{
  obfuscatedMarketplaceId: Scalars['String'];
  searchText: Scalars['String'];
  pageSize?: Maybe<Scalars['Int']>;
}>;


export type AxSearchQueryQuery = (
  { __typename?: 'Query' }
  & { axSearch: (
    { __typename?: 'AxSearchResults' }
    & Pick<AxSearchResults, 'searchResults'>
  ) }
);

export type BulkIngestAsinMetricsDataMutationVariables = Exact<{
  input: BulkIngestAsinMetricsRequest;
}>;


export type BulkIngestAsinMetricsDataMutation = (
  { __typename?: 'Mutation' }
  & { bulkIngestAsinMetricsData: (
    { __typename?: 'BulkIngestAsinMetricsResponse' }
    & { failedItems?: Maybe<Array<Maybe<(
      { __typename?: 'FailedAsinMetric' }
      & Pick<FailedAsinMetric, 'reason' | 'asin' | 'obfuscatedMarketplaceId'>
    )>>> }
  ) }
);

export type BulkIngestBrowseTreeMutationVariables = Exact<{
  input: BulkIngestBrowseTreeRequest;
}>;


export type BulkIngestBrowseTreeMutation = (
  { __typename?: 'Mutation' }
  & { bulkIngestBrowseTree: (
    { __typename?: 'BulkIngestBrowseTreeResponse' }
    & { failedItems?: Maybe<Array<Maybe<(
      { __typename?: 'FailedBrowseNode' }
      & Pick<FailedBrowseNode, 'reason' | 'browseNodeId' | 'obfuscatedMarketplaceId'>
    )>>> }
  ) }
);

export type BulkIngestMerchantInfoDataMutationVariables = Exact<{
  input: BulkIngestMerchantInfoRequest;
}>;


export type BulkIngestMerchantInfoDataMutation = (
  { __typename?: 'Mutation' }
  & { bulkIngestMerchantInfoData: (
    { __typename?: 'BulkIngestMerchantInfoResponse' }
    & { failedItems?: Maybe<Array<Maybe<(
      { __typename?: 'FailedMerchantInfo' }
      & Pick<FailedMerchantInfo, 'reason' | 'obfuscatedMerchantId' | 'obfuscatedMarketplaceId'>
    )>>> }
  ) }
);

export type BulkIngestNicheMetricsDataMutationVariables = Exact<{
  input: BulkIngestNicheMetricsRequest;
}>;


export type BulkIngestNicheMetricsDataMutation = (
  { __typename?: 'Mutation' }
  & { bulkIngestNicheMetricsData: (
    { __typename?: 'BulkIngestNicheMetricsResponse' }
    & { failedItems?: Maybe<Array<Maybe<(
      { __typename?: 'FailedNicheMetrics' }
      & Pick<FailedNicheMetrics, 'reason' | 'nicheId' | 'obfuscatedMarketplaceId'>
    )>>> }
  ) }
);

export type BulkIngestNichePdrDataMutationVariables = Exact<{
  input: BulkIngestNichePdrRequest;
}>;


export type BulkIngestNichePdrDataMutation = (
  { __typename?: 'Mutation' }
  & { bulkIngestNichePdrData: (
    { __typename?: 'BulkIngestNichePdrResponse' }
    & { failedItems?: Maybe<Array<Maybe<(
      { __typename?: 'FailedNichePdr' }
      & Pick<FailedNichePdr, 'nicheId' | 'obfuscatedMarketplaceId' | 'reason'>
    )>>> }
  ) }
);

export type BulkIngestNichePurchaseDriverDataMutationVariables = Exact<{
  input: BulkIngestNichePurchaseDriversRequest;
}>;


export type BulkIngestNichePurchaseDriverDataMutation = (
  { __typename?: 'Mutation' }
  & { bulkIngestNichePurchaseDriverData: (
    { __typename?: 'BulkIngestNichePurchaseDriversResponse' }
    & { failedItems?: Maybe<Array<Maybe<(
      { __typename?: 'FailedNichePurchaseDriver' }
      & Pick<FailedNichePurchaseDriver, 'nicheId' | 'obfuscatedMarketplaceId' | 'reason'>
    )>>> }
  ) }
);

export type BulkIngestNicheTrendsDataMutationVariables = Exact<{
  input: BulkIngestNicheTrendsRequest;
}>;


export type BulkIngestNicheTrendsDataMutation = (
  { __typename?: 'Mutation' }
  & { bulkIngestNicheTrendsData: (
    { __typename?: 'BulkIngestNicheTrendsResponse' }
    & { failedItems: Array<Maybe<(
      { __typename?: 'FailedTrendsMetric' }
      & Pick<FailedTrendsMetric, 'nicheId' | 'obfuscatedMarketplaceId' | 'datasetDate' | 'reason'>
    )>> }
  ) }
);

export type BulkIngestPurchaseIntentDataMutationVariables = Exact<{
  input: BulkIngestPurchaseIntentRequest;
}>;


export type BulkIngestPurchaseIntentDataMutation = (
  { __typename?: 'Mutation' }
  & { bulkIngestPurchaseIntentData: (
    { __typename?: 'BulkIngestPurchaseIntentResponse' }
    & { failedItems: Array<(
      { __typename?: 'FailedPurchaseIntent' }
      & Pick<FailedPurchaseIntent, 'id' | 'obfuscatedMarketplaceId' | 'reason'>
    )> }
  ) }
);

export type BulkIngestSearchTermMetricsDataMutationVariables = Exact<{
  input: BulkIngestSearchTermMetricsRequest;
}>;


export type BulkIngestSearchTermMetricsDataMutation = (
  { __typename?: 'Mutation' }
  & { bulkIngestSearchTermMetricsData: (
    { __typename?: 'BulkIngestSearchTermMetricsResponse' }
    & { failedItems?: Maybe<Array<Maybe<(
      { __typename?: 'FailedSearchTermMetric' }
      & Pick<FailedSearchTermMetric, 'reason' | 'searchTermId' | 'obfuscatedMarketplaceId'>
    )>>> }
  ) }
);

export type BulkIngestTrendsMetricsDataMutationVariables = Exact<{
  input: BulkIngestTrendsMetricsRequest;
}>;


export type BulkIngestTrendsMetricsDataMutation = (
  { __typename?: 'Mutation' }
  & { bulkIngestTrendsMetricsData: (
    { __typename?: 'BulkIngestTrendsMetricsResponse' }
    & { failedItems?: Maybe<Array<Maybe<(
      { __typename?: 'FailedTrendsMetric' }
      & Pick<FailedTrendsMetric, 'nicheId' | 'obfuscatedMarketplaceId' | 'datasetDate' | 'reason'>
    )>>> }
  ) }
);

export type DeleteOldIndicesMutationVariables = Exact<{
  input?: Maybe<DeleteOldIndicesRequest>;
}>;


export type DeleteOldIndicesMutation = (
  { __typename?: 'Mutation' }
  & { deleteOldIndices: (
    { __typename?: 'DeleteOldIndicesResponse' }
    & Pick<DeleteOldIndicesResponse, 'failure'>
  ) }
);

export type DeleteUserSavedItemsMutationVariables = Exact<{
  input: DeleteUserSavedItemsInput;
}>;


export type DeleteUserSavedItemsMutation = (
  { __typename?: 'Mutation' }
  & { deleteUserSavedItems: (
    { __typename?: 'DeleteUserSavedItemsResponse' }
    & Pick<DeleteUserSavedItemsResponse, 'validationFailed' | 'validationErrorType'>
  ) }
);

export type FlipAliasMutationVariables = Exact<{
  input: FlipAliasRequest;
}>;


export type FlipAliasMutation = (
  { __typename?: 'Mutation' }
  & { flipAlias: (
    { __typename?: 'FlipAliasResponse' }
    & Pick<FlipAliasResponse, 'failure'>
  ) }
);

export type GetBrowseTreeChildrenQueryVariables = Exact<{
  browseNodeId?: Maybe<Scalars['String']>;
  obfuscatedMarketplaceId: Scalars['String'];
}>;


export type GetBrowseTreeChildrenQuery = (
  { __typename?: 'Query' }
  & { browseTreeChildren: Array<Maybe<(
    { __typename?: 'BrowseNode' }
    & Pick<BrowseNode, 'browseNodeId' | 'browseNodeName'>
  )>> }
);

export type GetLandingPageInfoQueryVariables = Exact<{
  obfuscatedMarketplaceId: Scalars['String'];
}>;


export type GetLandingPageInfoQuery = (
  { __typename?: 'Query' }
  & { topMerchantNiches: Array<Maybe<(
    { __typename?: 'MerchantInfo' }
    & Pick<MerchantInfo, 'obfuscatedMerchantId' | 'obfuscatedMarketplaceId'>
    & { merchantNiches?: Maybe<Array<Maybe<(
      { __typename?: 'MerchantNiche' }
      & Pick<MerchantNiche, 'nicheId' | 'nicheTitle' | 'obfuscatedMarketplaceId' | 'referenceAsinImageUrl' | 'totalAsinClickShare'>
    )>>> }
  )>>, exampleNiches: Array<Maybe<(
    { __typename?: 'Niche' }
    & Pick<Niche, 'nicheId' | 'obfuscatedMarketplaceId' | 'nicheTitle' | 'referenceAsinImageUrl' | 'currency'>
    & { nicheSummary: (
      { __typename?: 'NicheSummary' }
      & Pick<NicheSummary, 'searchVolumeGrowthT180' | 'searchVolumeGrowthT180Trending' | 'minimumAverageUnitsSoldT180' | 'maximumAverageUnitsSoldT180' | 'averageUnitsSoldT180Trending'>
    ), highlightedTrendsMetrics?: Maybe<Array<Maybe<(
      { __typename?: 'TrendsMetrics' }
      & Pick<TrendsMetrics, 'datasetDate' | 'productCount' | 'averagePriceT7' | 'productCountT90' | 'avgSellingPriceT7'>
    )>>> }
  )>>, topTrendingNiches: Array<Maybe<(
    { __typename?: 'Niche' }
    & Pick<Niche, 'nicheId' | 'obfuscatedMarketplaceId' | 'nicheTitle' | 'referenceAsinImageUrl' | 'currency'>
    & { nicheSummary: (
      { __typename?: 'NicheSummary' }
      & Pick<NicheSummary, 'searchVolumeGrowthT90' | 'searchVolumeGrowthT90Diff' | 'searchVolumeGrowthT90LastWeek'>
    ) }
  )>>, downTrendingNiches: Array<Maybe<(
    { __typename?: 'Niche' }
    & Pick<Niche, 'nicheId' | 'obfuscatedMarketplaceId' | 'nicheTitle' | 'referenceAsinImageUrl' | 'currency'>
    & { nicheSummary: (
      { __typename?: 'NicheSummary' }
      & Pick<NicheSummary, 'searchVolumeGrowthT90' | 'searchVolumeGrowthT90Diff' | 'searchVolumeGrowthT90LastWeek'>
    ) }
  )>>, nichesWithMostNegativeMentions: Array<Maybe<(
    { __typename?: 'NichePdr' }
    & Pick<NichePdr, 'nicheId' | 'nicheTitle' | 'obfuscatedMarketplaceId' | 'referenceAsinImageUrl'>
    & { pdrTopics?: Maybe<Array<Maybe<(
      { __typename?: 'NichePDRTopic' }
      & Pick<NichePdrTopic, 'name'>
      & { negativeReviewInsights?: Maybe<(
        { __typename?: 'NicheCustomerReviewInsights' }
        & Pick<NicheCustomerReviewInsights, 'percentOfMentions'>
      )> }
    )>>> }
  )>> }
);

export type GetLandingPageInfoWithPurchaseDriversQueryVariables = Exact<{
  obfuscatedMarketplaceId: Scalars['String'];
}>;


export type GetLandingPageInfoWithPurchaseDriversQuery = (
  { __typename?: 'Query' }
  & { topMerchantNiches: Array<Maybe<(
    { __typename?: 'MerchantInfo' }
    & Pick<MerchantInfo, 'obfuscatedMerchantId' | 'obfuscatedMarketplaceId'>
    & { merchantNiches?: Maybe<Array<Maybe<(
      { __typename?: 'MerchantNiche' }
      & Pick<MerchantNiche, 'nicheId' | 'nicheTitle' | 'obfuscatedMarketplaceId' | 'referenceAsinImageUrl' | 'totalAsinClickShare'>
    )>>> }
  )>>, exampleNiches: Array<Maybe<(
    { __typename?: 'Niche' }
    & Pick<Niche, 'nicheId' | 'obfuscatedMarketplaceId' | 'nicheTitle' | 'referenceAsinImageUrl' | 'currency'>
    & { nicheSummary: (
      { __typename?: 'NicheSummary' }
      & Pick<NicheSummary, 'searchVolumeGrowthT180' | 'searchVolumeGrowthT180Trending' | 'minimumAverageUnitsSoldT180' | 'maximumAverageUnitsSoldT180' | 'averageUnitsSoldT180Trending'>
    ), highlightedTrendsMetrics?: Maybe<Array<Maybe<(
      { __typename?: 'TrendsMetrics' }
      & Pick<TrendsMetrics, 'datasetDate' | 'productCount' | 'averagePriceT7' | 'productCountT90' | 'avgSellingPriceT7'>
    )>>> }
  )>>, topTrendingNiches: Array<Maybe<(
    { __typename?: 'Niche' }
    & Pick<Niche, 'nicheId' | 'obfuscatedMarketplaceId' | 'nicheTitle' | 'referenceAsinImageUrl' | 'currency'>
    & { nicheSummary: (
      { __typename?: 'NicheSummary' }
      & Pick<NicheSummary, 'searchVolumeGrowthT90' | 'searchVolumeGrowthT90Diff' | 'searchVolumeGrowthT90LastWeek'>
    ) }
  )>>, downTrendingNiches: Array<Maybe<(
    { __typename?: 'Niche' }
    & Pick<Niche, 'nicheId' | 'obfuscatedMarketplaceId' | 'nicheTitle' | 'referenceAsinImageUrl' | 'currency'>
    & { nicheSummary: (
      { __typename?: 'NicheSummary' }
      & Pick<NicheSummary, 'searchVolumeGrowthT90' | 'searchVolumeGrowthT90Diff' | 'searchVolumeGrowthT90LastWeek'>
    ) }
  )>>, nichesWithMostNegativeMentions: Array<Maybe<(
    { __typename?: 'NichePdr' }
    & Pick<NichePdr, 'nicheId' | 'nicheTitle' | 'obfuscatedMarketplaceId' | 'referenceAsinImageUrl'>
    & { pdrTopics?: Maybe<Array<Maybe<(
      { __typename?: 'NichePDRTopic' }
      & Pick<NichePdrTopic, 'name'>
      & { negativeReviewInsights?: Maybe<(
        { __typename?: 'NicheCustomerReviewInsights' }
        & Pick<NicheCustomerReviewInsights, 'percentOfMentions'>
      )> }
    )>>> }
  )>>, nichesWithHighestPurchaseDriver: Array<(
    { __typename?: 'NichePurchaseDriverRecommendation' }
    & Pick<NichePurchaseDriverRecommendation, 'nicheId' | 'nicheTitle' | 'obfuscatedMarketplaceId' | 'nicheImageUrl'>
    & { purchaseDriver: (
      { __typename?: 'PurchaseDriver' }
      & Pick<PurchaseDriver, 'feature' | 'impact'>
    ) }
  )> }
);

export type GetLendingOfferDetailsQueryVariables = Exact<{
  obfuscatedMarketplaceId: Scalars['String'];
  partnerAccountId?: Maybe<Scalars['String']>;
}>;


export type GetLendingOfferDetailsQuery = (
  { __typename?: 'Query' }
  & { lendingOfferDetails: (
    { __typename?: 'GetLendingOfferDetailsResponse' }
    & Pick<GetLendingOfferDetailsResponse, 'isContentAvailable'>
    & { lendingOfferDetails?: Maybe<(
      { __typename?: 'LendingOfferDetails' }
      & Pick<LendingOfferDetails, 'maxLendingOffer' | 'currency'>
    )> }
  ) }
);

export type GetMerchantInfoQueryVariables = Exact<{
  merchantInfo: MerchantInfoRequest;
}>;


export type GetMerchantInfoQuery = (
  { __typename?: 'Query' }
  & { merchantInfo: (
    { __typename?: 'MerchantInfo' }
    & Pick<MerchantInfo, 'obfuscatedMerchantId' | 'obfuscatedMarketplaceId'>
    & { browsePaths: Array<Maybe<(
      { __typename?: 'BrowsePath' }
      & { rootBrowseNode: (
        { __typename?: 'BrowseNode' }
        & Pick<BrowseNode, 'browseNodeId' | 'browseNodeName'>
      ), level1BrowseNode: (
        { __typename?: 'BrowseNode' }
        & Pick<BrowseNode, 'browseNodeId' | 'browseNodeName'>
      ), level2BrowseNode: (
        { __typename?: 'BrowseNode' }
        & Pick<BrowseNode, 'browseNodeId' | 'browseNodeName'>
      ), level3BrowseNode: (
        { __typename?: 'BrowseNode' }
        & Pick<BrowseNode, 'browseNodeId' | 'browseNodeName'>
      ), level4BrowseNode?: Maybe<(
        { __typename?: 'BrowseNode' }
        & Pick<BrowseNode, 'browseNodeId' | 'browseNodeName'>
      )> }
    )>> }
  ) }
);

export type GetMerchantInfoByPartnerIdQueryVariables = Exact<{
  obfuscatedMarketplaceId: Scalars['String'];
  partnerAccountId?: Maybe<Scalars['String']>;
}>;


export type GetMerchantInfoByPartnerIdQuery = (
  { __typename?: 'Query' }
  & { merchantInfoByPartnerId: Array<Maybe<(
    { __typename?: 'MerchantInfo' }
    & Pick<MerchantInfo, 'obfuscatedMerchantId' | 'obfuscatedMarketplaceId'>
    & { merchantNiches?: Maybe<Array<Maybe<(
      { __typename?: 'MerchantNiche' }
      & Pick<MerchantNiche, 'nicheId' | 'nicheTitle' | 'obfuscatedMarketplaceId' | 'referenceAsinImageUrl' | 'totalAsinClickShare'>
    )>>> }
  )>> }
);

export type GetNicheQueryVariables = Exact<{
  nicheInput: NicheInput;
}>;


export type GetNicheQuery = (
  { __typename?: 'Query' }
  & { niche: (
    { __typename?: 'Niche' }
    & Pick<Niche, 'nicheId' | 'obfuscatedMarketplaceId' | 'nicheTitle' | 'referenceAsinImageUrl' | 'currency' | 'lastUpdatedTimeISO8601'>
    & { nicheBrowsePath?: Maybe<Array<Maybe<(
      { __typename?: 'BrowseNode' }
      & Pick<BrowseNode, 'browseNodeId' | 'browseNodeName'>
    )>>>, nicheSummary: (
      { __typename?: 'NicheSummary' }
      & Pick<NicheSummary, 'searchVolumeT90' | 'searchVolumeGrowthT90' | 'searchVolumeT360' | 'searchVolumeGrowthT180' | 'searchVolumeGrowthT360' | 'minimumUnitsSoldT90' | 'maximumUnitsSoldT90' | 'minimumUnitsSoldT360' | 'maximumUnitsSoldT360' | 'minimumAverageUnitsSoldT360' | 'maximumAverageUnitsSoldT360' | 'minimumPrice' | 'maximumPrice' | 'salesPotentialScore' | 'productCount' | 'returnRateT360' | 'avgPrice' | 'avgPriceT360' | 'nicheType' | 'adSpendPostLaunch90d' | 'glanceViewPostLaunch90d' | 'quantityShippedPostLaunch90d' | 'purchaseConversionRatePostLaunch90d' | 'totalFeesT365' | 'totalFeesNonPeakT365' | 'totalFeesPeakT365' | 'amazonFeesT365' | 'amazonFeesNonPeakT365' | 'amazonFeesPeakT365' | 'referralFeeT365' | 'referralFeeNonPeakT365' | 'referralFeePeakT365' | 'variableClosingFeeT365' | 'variableClosingFeeNonPeakT365' | 'variableClosingFeePeakT365' | 'fixedClosingFeeT365' | 'fixedClosingFeeNonPeakT365' | 'fixedClosingFeePeakT365' | 'fulfillmentFeesT365' | 'fulfillmentFeesNonPeakT365' | 'fulfillmentFeesPeakT365' | 'fbaFeeT365' | 'fbaFeeNonPeakT365' | 'fbaFeePeakT365' | 'digitalServicesFeeT365' | 'digitalServicesFeeNonPeakT365' | 'digitalServicesFeePeakT365' | 'storageFeesT365' | 'storageFeesNonPeakT365' | 'storageFeesPeakT365' | 'monthlyStorageFeeT365' | 'monthlyStorageFeeNonPeakT365' | 'monthlyStorageFeePeakT365' | 'longtermStorageFeeT365' | 'longtermStorageFeeNonPeakT365' | 'longtermStorageFeePeakT365' | 'refundFeeT365' | 'refundFeeNonPeakT365' | 'refundFeePeakT365'>
    ), launchPotential: (
      { __typename?: 'LaunchPotential' }
      & { productCount?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, sponsoredProductsPercentage?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, sponsoredProductsPercentageT360?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, primeProductsPercentage?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, primeProductsPercentageT360?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, top5ProductsClickShare?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, top5ProductsClickShareT360?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, top5BrandsClickShare?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, top5BrandsClickShareT360?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, top20ProductsClickShare?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, top20ProductsClickShareT360?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, top20BrandsClickShare?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, top20BrandsClickShareT360?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, avgBestSellerRank?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, avgProductPrice?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, avgReviewCount?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, avgReviewRating?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, brandCount?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, brandCountT360?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, sellingPartnerCount?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, sellingPartnerCountT360?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, avgBrandAge?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, avgBrandAgeT360?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, avgSellingPartnerAge?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, newProductsLaunchedT180?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, successfulLaunchesT90?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, successfulLaunchesT180?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, newProductsLaunchedT360?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, successfulLaunchesT360?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, avgOOSRate?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, avgOOSRateT360?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, avgDetailPageQuality?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )> }
    ), asinMetrics: Array<(
      { __typename?: 'AsinMetrics' }
      & Pick<AsinMetrics, 'asin' | 'asinTitle' | 'asinImageUrl' | 'avgPrice' | 'avgPriceT360' | 'brand' | 'category' | 'launchDate' | 'clickCount' | 'clickShareT90' | 'currency' | 'customerRating' | 'bestSellersRanking' | 'avgSellerVendorCount' | 'totalReviews' | 'clickCountT360' | 'clickShareT360' | 'avgSellerVendorCountT360'>
    )>, searchTermMetrics: Array<(
      { __typename?: 'SearchTermMetrics' }
      & Pick<SearchTermMetrics, 'searchTermId' | 'searchTerm' | 'searchConversionRate' | 'searchVolumeT90' | 'searchVolumeQoq' | 'searchVolumeYoy' | 'searchVolumeT360' | 'searchVolumeGrowthT180' | 'searchVolumeGrowthT360Yoy' | 'searchConversionRateT360' | 'clickShare' | 'clickShareT360'>
      & { topClickedProducts?: Maybe<Array<Maybe<(
        { __typename?: 'ProductInfo' }
        & Pick<ProductInfo, 'asin' | 'asinTitle' | 'asinImageUrl' | 'obfuscatedMarketplaceId'>
      )>>> }
    )>, trendsMetrics?: Maybe<Array<Maybe<(
      { __typename?: 'TrendsMetrics' }
      & Pick<TrendsMetrics, 'datasetDate' | 'searchVolumeT7' | 'productCount' | 'averagePriceT7' | 'searchConversionRateT7' | 'sellingPartnerCount' | 'brandCount' | 'productCountT90' | 'avgSellingPriceT7' | 'sellingPartnerCountT7' | 'brandCountT7' | 'primeProductCountT7' | 'sponsoredProductCountT7' | 'avgOosRateT7' | 'newProductCountT90' | 'successLaunchProductCountT90' | 'avgRatingsOfProducts' | 'avgReviewCountOfProducts' | 'avgBestSellersRank' | 'top5ProductsClickShareT7' | 'top20ProductsClickShareT7' | 'top5BrandClickShareT7' | 'top20BrandClickShareT7' | 'avgBrandAgeInDays' | 'avgSellingPartnerAgeInDays'>
    )>>>, nichePdr?: Maybe<(
      { __typename?: 'NichePdr' }
      & Pick<NichePdr, 'lastUpdatedTimeISO8601'>
      & { positiveCustomerReviewInsights?: Maybe<Array<Maybe<(
        { __typename?: 'NicheCustomerReviewTopicInsights' }
        & Pick<NicheCustomerReviewTopicInsights, 'topic' | 'percentOfMentions' | 'verbatims'>
      )>>>, negativeCustomerReviewInsights?: Maybe<Array<Maybe<(
        { __typename?: 'NicheCustomerReviewTopicInsights' }
        & Pick<NicheCustomerReviewTopicInsights, 'topic' | 'percentOfMentions' | 'verbatims'>
      )>>>, productStarRatingImpact?: Maybe<Array<Maybe<(
        { __typename?: 'NicheProductStarRatingImpact' }
        & Pick<NicheProductStarRatingImpact, 'topic' | 'starRatingImpactTop25PercentProducts' | 'starRatingImpactAllProducts'>
      )>>>, pdrTopics?: Maybe<Array<Maybe<(
        { __typename?: 'NichePDRTopic' }
        & Pick<NichePdrTopic, 'name'>
        & { positiveReviewInsights?: Maybe<(
          { __typename?: 'NicheCustomerReviewInsights' }
          & Pick<NicheCustomerReviewInsights, 'percentOfMentions' | 'verbatims'>
          & { trends?: Maybe<Array<Maybe<(
            { __typename?: 'NicheReviewsInsightsTrend' }
            & Pick<NicheReviewsInsightsTrend, 'datasetDate' | 'percentOfMentionsAllProducts' | 'percentOfMentionsTop25PercentProducts'>
          )>>> }
        )>, negativeReviewInsights?: Maybe<(
          { __typename?: 'NicheCustomerReviewInsights' }
          & Pick<NicheCustomerReviewInsights, 'percentOfMentions' | 'verbatims'>
          & { trends?: Maybe<Array<Maybe<(
            { __typename?: 'NicheReviewsInsightsTrend' }
            & Pick<NicheReviewsInsightsTrend, 'datasetDate' | 'percentOfMentionsAllProducts' | 'percentOfMentionsTop25PercentProducts'>
          )>>> }
        )>, starRatingImpact?: Maybe<(
          { __typename?: 'NicheCustomerReviewStarRatingImpact' }
          & Pick<NicheCustomerReviewStarRatingImpact, 'starRatingImpactAllProducts' | 'starRatingImpactTop25PercentProducts'>
        )>, returnsInsights?: Maybe<(
          { __typename?: 'NicheCustomerReturnsInsights' }
          & Pick<NicheCustomerReturnsInsights, 'percentOfMentions'>
          & { trends?: Maybe<Array<Maybe<(
            { __typename?: 'NicheReturnsInsightsTrend' }
            & Pick<NicheReturnsInsightsTrend, 'datasetDate' | 'percentOfMentions'>
          )>>> }
        )>, subTopics?: Maybe<Array<Maybe<(
          { __typename?: 'NichePDRTopic' }
          & Pick<NichePdrTopic, 'name'>
          & { positiveReviewInsights?: Maybe<(
            { __typename?: 'NicheCustomerReviewInsights' }
            & Pick<NicheCustomerReviewInsights, 'percentOfMentions' | 'verbatims'>
          )>, negativeReviewInsights?: Maybe<(
            { __typename?: 'NicheCustomerReviewInsights' }
            & Pick<NicheCustomerReviewInsights, 'percentOfMentions' | 'verbatims'>
          )> }
        )>>> }
      )>>> }
    )> }
  ) }
);

export type GetNichePurchaseDriversQueryVariables = Exact<{
  input: NicheInput;
}>;


export type GetNichePurchaseDriversQuery = (
  { __typename?: 'Query' }
  & { nichePurchaseDrivers?: Maybe<(
    { __typename?: 'NichePurchaseDriverInfo' }
    & Pick<NichePurchaseDriverInfo, 'lastUpdatedTimeISO8601'>
    & { positiveDrivers: Array<(
      { __typename?: 'PurchaseDriver' }
      & Pick<PurchaseDriver, 'feature' | 'impact'>
    )>, negativeDrivers: Array<(
      { __typename?: 'PurchaseDriver' }
      & Pick<PurchaseDriver, 'feature' | 'impact'>
    )> }
  )> }
);

export type GetNichePurchaseDriverRecommendationsQueryVariables = Exact<{
  obfuscatedMarketplaceId: Scalars['String'];
  partnerAccountId?: Maybe<Scalars['String']>;
}>;


export type GetNichePurchaseDriverRecommendationsQuery = (
  { __typename?: 'Query' }
  & { nichePurchaseDriverRecommendations: Array<(
    { __typename?: 'NichePurchaseDriverRecommendation' }
    & Pick<NichePurchaseDriverRecommendation, 'nicheId' | 'nicheTitle' | 'obfuscatedMarketplaceId' | 'nicheImageUrl'>
    & { purchaseDriver: (
      { __typename?: 'PurchaseDriver' }
      & Pick<PurchaseDriver, 'feature' | 'impact'>
    ) }
  )> }
);

export type GetNicheWithPurchaseDriversQueryVariables = Exact<{
  nicheInput: NicheInput;
}>;


export type GetNicheWithPurchaseDriversQuery = (
  { __typename?: 'Query' }
  & { niche: (
    { __typename?: 'Niche' }
    & Pick<Niche, 'nicheId' | 'obfuscatedMarketplaceId' | 'nicheTitle' | 'referenceAsinImageUrl' | 'currency' | 'lastUpdatedTimeISO8601'>
    & { nicheBrowsePath?: Maybe<Array<Maybe<(
      { __typename?: 'BrowseNode' }
      & Pick<BrowseNode, 'browseNodeId' | 'browseNodeName'>
    )>>>, nicheSummary: (
      { __typename?: 'NicheSummary' }
      & Pick<NicheSummary, 'searchVolumeT90' | 'searchVolumeGrowthT90' | 'searchVolumeT360' | 'searchVolumeGrowthT180' | 'searchVolumeGrowthT360' | 'minimumUnitsSoldT90' | 'maximumUnitsSoldT90' | 'minimumUnitsSoldT360' | 'maximumUnitsSoldT360' | 'minimumAverageUnitsSoldT360' | 'maximumAverageUnitsSoldT360' | 'minimumPrice' | 'maximumPrice' | 'salesPotentialScore' | 'productCount' | 'returnRateT360' | 'avgPrice' | 'avgPriceT360' | 'nicheType'>
    ), launchPotential: (
      { __typename?: 'LaunchPotential' }
      & { productCount?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, sponsoredProductsPercentage?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, sponsoredProductsPercentageT360?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, primeProductsPercentage?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, primeProductsPercentageT360?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, top5ProductsClickShare?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, top5ProductsClickShareT360?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, top5BrandsClickShare?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, top5BrandsClickShareT360?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, top20ProductsClickShare?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, top20ProductsClickShareT360?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, top20BrandsClickShare?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, top20BrandsClickShareT360?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, avgBestSellerRank?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, avgProductPrice?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, avgReviewCount?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, avgReviewRating?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, brandCount?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, brandCountT360?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, sellingPartnerCount?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, sellingPartnerCountT360?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, avgBrandAge?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, avgBrandAgeT360?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, avgSellingPartnerAge?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, newProductsLaunchedT180?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, successfulLaunchesT90?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, successfulLaunchesT180?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, newProductsLaunchedT360?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, successfulLaunchesT360?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, avgOOSRate?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, avgOOSRateT360?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )>, avgDetailPageQuality?: Maybe<(
        { __typename?: 'Stats' }
        & Pick<Stats, 'currentValue' | 'qoq' | 'yoy'>
      )> }
    ), asinMetrics: Array<(
      { __typename?: 'AsinMetrics' }
      & Pick<AsinMetrics, 'asin' | 'asinTitle' | 'asinImageUrl' | 'avgPrice' | 'avgPriceT360' | 'brand' | 'category' | 'launchDate' | 'clickCount' | 'clickShareT90' | 'currency' | 'customerRating' | 'bestSellersRanking' | 'avgSellerVendorCount' | 'totalReviews' | 'clickCountT360' | 'clickShareT360' | 'avgSellerVendorCountT360'>
    )>, searchTermMetrics: Array<(
      { __typename?: 'SearchTermMetrics' }
      & Pick<SearchTermMetrics, 'searchTermId' | 'searchTerm' | 'searchConversionRate' | 'searchVolumeT90' | 'searchVolumeQoq' | 'searchVolumeYoy' | 'searchVolumeT360' | 'searchVolumeGrowthT180' | 'searchVolumeGrowthT360Yoy' | 'searchConversionRateT360' | 'clickShare' | 'clickShareT360'>
      & { topClickedProducts?: Maybe<Array<Maybe<(
        { __typename?: 'ProductInfo' }
        & Pick<ProductInfo, 'asin' | 'asinTitle' | 'asinImageUrl' | 'obfuscatedMarketplaceId'>
      )>>> }
    )>, trendsMetrics?: Maybe<Array<Maybe<(
      { __typename?: 'TrendsMetrics' }
      & Pick<TrendsMetrics, 'datasetDate' | 'searchVolumeT7' | 'productCount' | 'averagePriceT7' | 'searchConversionRateT7' | 'sellingPartnerCount' | 'brandCount'>
    )>>>, nichePdr?: Maybe<(
      { __typename?: 'NichePdr' }
      & Pick<NichePdr, 'lastUpdatedTimeISO8601'>
      & { positiveCustomerReviewInsights?: Maybe<Array<Maybe<(
        { __typename?: 'NicheCustomerReviewTopicInsights' }
        & Pick<NicheCustomerReviewTopicInsights, 'topic' | 'percentOfMentions' | 'verbatims'>
      )>>>, negativeCustomerReviewInsights?: Maybe<Array<Maybe<(
        { __typename?: 'NicheCustomerReviewTopicInsights' }
        & Pick<NicheCustomerReviewTopicInsights, 'topic' | 'percentOfMentions' | 'verbatims'>
      )>>>, productStarRatingImpact?: Maybe<Array<Maybe<(
        { __typename?: 'NicheProductStarRatingImpact' }
        & Pick<NicheProductStarRatingImpact, 'topic' | 'starRatingImpactTop25PercentProducts' | 'starRatingImpactAllProducts'>
      )>>>, pdrTopics?: Maybe<Array<Maybe<(
        { __typename?: 'NichePDRTopic' }
        & Pick<NichePdrTopic, 'name'>
        & { positiveReviewInsights?: Maybe<(
          { __typename?: 'NicheCustomerReviewInsights' }
          & Pick<NicheCustomerReviewInsights, 'percentOfMentions' | 'verbatims'>
          & { trends?: Maybe<Array<Maybe<(
            { __typename?: 'NicheReviewsInsightsTrend' }
            & Pick<NicheReviewsInsightsTrend, 'datasetDate' | 'percentOfMentionsAllProducts' | 'percentOfMentionsTop25PercentProducts'>
          )>>> }
        )>, negativeReviewInsights?: Maybe<(
          { __typename?: 'NicheCustomerReviewInsights' }
          & Pick<NicheCustomerReviewInsights, 'percentOfMentions' | 'verbatims'>
          & { trends?: Maybe<Array<Maybe<(
            { __typename?: 'NicheReviewsInsightsTrend' }
            & Pick<NicheReviewsInsightsTrend, 'datasetDate' | 'percentOfMentionsAllProducts' | 'percentOfMentionsTop25PercentProducts'>
          )>>> }
        )>, starRatingImpact?: Maybe<(
          { __typename?: 'NicheCustomerReviewStarRatingImpact' }
          & Pick<NicheCustomerReviewStarRatingImpact, 'starRatingImpactAllProducts' | 'starRatingImpactTop25PercentProducts'>
        )>, returnsInsights?: Maybe<(
          { __typename?: 'NicheCustomerReturnsInsights' }
          & Pick<NicheCustomerReturnsInsights, 'percentOfMentions'>
          & { trends?: Maybe<Array<Maybe<(
            { __typename?: 'NicheReturnsInsightsTrend' }
            & Pick<NicheReturnsInsightsTrend, 'datasetDate' | 'percentOfMentions'>
          )>>> }
        )>, subTopics?: Maybe<Array<Maybe<(
          { __typename?: 'NichePDRTopic' }
          & Pick<NichePdrTopic, 'name'>
          & { positiveReviewInsights?: Maybe<(
            { __typename?: 'NicheCustomerReviewInsights' }
            & Pick<NicheCustomerReviewInsights, 'percentOfMentions' | 'verbatims'>
          )>, negativeReviewInsights?: Maybe<(
            { __typename?: 'NicheCustomerReviewInsights' }
            & Pick<NicheCustomerReviewInsights, 'percentOfMentions' | 'verbatims'>
          )> }
        )>>> }
      )>>> }
    )> }
  ), nichePurchaseDrivers?: Maybe<(
    { __typename?: 'NichePurchaseDriverInfo' }
    & Pick<NichePurchaseDriverInfo, 'lastUpdatedTimeISO8601'>
    & { positiveDrivers: Array<(
      { __typename?: 'PurchaseDriver' }
      & Pick<PurchaseDriver, 'feature' | 'impact'>
    )>, negativeDrivers: Array<(
      { __typename?: 'PurchaseDriver' }
      & Pick<PurchaseDriver, 'feature' | 'impact'>
    )> }
  )> }
);

export type GetNichesQueryVariables = Exact<{
  filter: NicheFilter;
  useNewQuery?: Maybe<Scalars['Boolean']>;
  searchImprovementsEnabled?: Maybe<Scalars['Boolean']>;
}>;


export type GetNichesQuery = (
  { __typename?: 'Query' }
  & { niches: Array<Maybe<(
    { __typename?: 'Niche' }
    & Pick<Niche, 'nicheId' | 'obfuscatedMarketplaceId' | 'nicheTitle' | 'referenceAsinImageUrl' | 'currency'>
    & { nicheSummary: (
      { __typename?: 'NicheSummary' }
      & Pick<NicheSummary, 'searchVolumeT90' | 'searchVolumeGrowthT90' | 'searchVolumeT360' | 'searchVolumeGrowthT180' | 'searchVolumeGrowthT360' | 'minimumUnitsSoldT90' | 'maximumUnitsSoldT90' | 'minimumUnitsSoldT360' | 'maximumUnitsSoldT360' | 'minimumAverageUnitsSoldT360' | 'maximumAverageUnitsSoldT360' | 'minimumPrice' | 'maximumPrice' | 'salesPotentialScore' | 'productCount' | 'avgPrice' | 'avgPriceT360' | 'demand' | 'category' | 'nicheType' | 'returnRateT360'>
    ), topSearchTermMetrics: Array<(
      { __typename?: 'SearchTermMetrics' }
      & Pick<SearchTermMetrics, 'searchTerm'>
    )> }
  )>> }
);

export type GetPurchaseIntentQueryVariables = Exact<{
  purchaseIntentInput: PurchaseIntentInput;
}>;


export type GetPurchaseIntentQuery = (
  { __typename?: 'Query' }
  & { purchaseIntent: (
    { __typename?: 'PurchaseIntent' }
    & Pick<PurchaseIntent, 'id' | 'obfuscatedMarketplaceId' | 'title' | 'browseNodeIds' | 'tags'>
    & { metrics: (
      { __typename?: 'PurchaseIntentMetrics' }
      & Pick<PurchaseIntentMetrics, 'annualizedEntitlementT30' | 'topKeywordsT30' | 'keywordCountT30' | 'clickCountT30' | 'impressionCountT30' | 'purchaseRateT30' | 'searchVolumeT30' | 'datasetDate'>
    ) }
  ) }
);

export type GetStatsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetStatsQuery = (
  { __typename?: 'Query' }
  & { getStats: (
    { __typename?: 'GetStatsResponse' }
    & { esStats: (
      { __typename?: 'ElasticSearchStats' }
      & Pick<ElasticSearchStats, 'dataLastUpdatedDate' | 'dataAgeInDays' | 'dataAgeInHours'>
      & { aliasIndexMappings: Array<(
        { __typename?: 'AliasIndexMapping' }
        & Pick<AliasIndexMapping, 'aliasName' | 'indexName'>
      )> }
    ) }
  ) }
);

export type GetTopPerformanceNichesQueryVariables = Exact<{
  obfuscatedMarketplaceId: Scalars['String'];
  partnerAccountId?: Maybe<Scalars['String']>;
}>;


export type GetTopPerformanceNichesQuery = (
  { __typename?: 'Query' }
  & { topPerformanceNiches: Array<Maybe<(
    { __typename?: 'Niche' }
    & Pick<Niche, 'nicheId' | 'obfuscatedMarketplaceId' | 'nicheTitle' | 'referenceAsinImageUrl' | 'currency'>
    & { nicheSummary: (
      { __typename?: 'NicheSummary' }
      & Pick<NicheSummary, 'searchVolumeGrowthT360' | 'searchVolumeGrowthT360Trending' | 'minimumAverageUnitsSoldT360' | 'maximumAverageUnitsSoldT360' | 'averageUnitsSoldT360Trending'>
    ), highlightedTrendsMetrics?: Maybe<Array<Maybe<(
      { __typename?: 'TrendsMetrics' }
      & Pick<TrendsMetrics, 'datasetDate' | 'productCount' | 'averagePriceT7' | 'productCountT90' | 'avgSellingPriceT7'>
    )>>> }
  )>> }
);

export type GetTopPerformanceNichesT180QueryVariables = Exact<{
  obfuscatedMarketplaceId: Scalars['String'];
  partnerAccountId?: Maybe<Scalars['String']>;
}>;


export type GetTopPerformanceNichesT180Query = (
  { __typename?: 'Query' }
  & { topPerformanceNiches: Array<Maybe<(
    { __typename?: 'Niche' }
    & Pick<Niche, 'nicheId' | 'obfuscatedMarketplaceId' | 'nicheTitle' | 'referenceAsinImageUrl' | 'currency'>
    & { nicheSummary: (
      { __typename?: 'NicheSummary' }
      & Pick<NicheSummary, 'searchVolumeGrowthT180' | 'searchVolumeGrowthT180Trending' | 'minimumAverageUnitsSoldT180' | 'maximumAverageUnitsSoldT180' | 'averageUnitsSoldT180Trending'>
    ), highlightedTrendsMetrics?: Maybe<Array<Maybe<(
      { __typename?: 'TrendsMetrics' }
      & Pick<TrendsMetrics, 'datasetDate' | 'productCount' | 'averagePriceT7' | 'productCountT90' | 'avgSellingPriceT7'>
    )>>> }
  )>> }
);

export type GetTrendingNichesQueryVariables = Exact<{
  obfuscatedMarketplaceId: Scalars['String'];
  filter: TrendingFilter;
  partnerAccountId?: Maybe<Scalars['String']>;
}>;


export type GetTrendingNichesQuery = (
  { __typename?: 'Query' }
  & { trendingNiches: Array<Maybe<(
    { __typename?: 'Niche' }
    & Pick<Niche, 'nicheId' | 'obfuscatedMarketplaceId' | 'nicheTitle' | 'referenceAsinImageUrl' | 'currency'>
    & { nicheSummary: (
      { __typename?: 'NicheSummary' }
      & Pick<NicheSummary, 'searchVolumeGrowthT90' | 'searchVolumeGrowthT90Diff' | 'searchVolumeGrowthT90LastWeek'>
    ) }
  )>> }
);

export type GetTrendingNichesByPdrMetricsQueryVariables = Exact<{
  obfuscatedMarketplaceId: Scalars['String'];
  filter: TrendingNichePdrFilter;
  partnerAccountId?: Maybe<Scalars['String']>;
}>;


export type GetTrendingNichesByPdrMetricsQuery = (
  { __typename?: 'Query' }
  & { trendingNichesByPdrMetrics: Array<Maybe<(
    { __typename?: 'NichePdr' }
    & Pick<NichePdr, 'nicheId' | 'nicheTitle' | 'obfuscatedMarketplaceId' | 'referenceAsinImageUrl'>
    & { positiveCustomerReviewInsights?: Maybe<Array<Maybe<(
      { __typename?: 'NicheCustomerReviewTopicInsights' }
      & Pick<NicheCustomerReviewTopicInsights, 'topic' | 'percentOfMentions'>
    )>>>, negativeCustomerReviewInsights?: Maybe<Array<Maybe<(
      { __typename?: 'NicheCustomerReviewTopicInsights' }
      & Pick<NicheCustomerReviewTopicInsights, 'topic' | 'percentOfMentions'>
    )>>>, pdrTopics?: Maybe<Array<Maybe<(
      { __typename?: 'NichePDRTopic' }
      & Pick<NichePdrTopic, 'name'>
      & { negativeReviewInsights?: Maybe<(
        { __typename?: 'NicheCustomerReviewInsights' }
        & Pick<NicheCustomerReviewInsights, 'percentOfMentions'>
      )> }
    )>>> }
  )>> }
);

export type GetUserContextQueryVariables = Exact<{ [key: string]: never; }>;


export type GetUserContextQuery = (
  { __typename?: 'Query' }
  & { userContext: (
    { __typename?: 'UserContext' }
    & Pick<UserContext, 'partnerAccountId' | 'obfuscatedCustomerId' | 'monsSessionId' | 'monsSite' | 'antiCsrfToken' | 'marketplaceSelection' | 'merchantId' | 'requestId'>
  ) }
);

export type GetUserSavedItemsQueryVariables = Exact<{
  input: UserSavedItemsInput;
}>;


export type GetUserSavedItemsQuery = (
  { __typename?: 'Query' }
  & { userSavedItems: (
    { __typename?: 'UserSavedItemsResponse' }
    & { items: Array<Maybe<(
      { __typename: 'UserSavedNicheData' }
      & Pick<UserSavedNicheData, 'nicheId' | 'nicheTitle' | 'savedDateISO8601' | 'top3Asins' | 'top3Keywords'>
    ) | (
      { __typename: 'UserSavedAsinData' }
      & Pick<UserSavedAsinData, 'asinId' | 'asinTitle' | 'savedDateISO8601'>
    )>> }
  ) }
);

export type IsHealthyQueryQueryVariables = Exact<{ [key: string]: never; }>;


export type IsHealthyQueryQuery = (
  { __typename?: 'Query' }
  & { isHealthy: (
    { __typename?: 'HealthCheckResponse' }
    & Pick<HealthCheckResponse, 'healthy'>
  ) }
);

export type NichesByAsinQueryVariables = Exact<{
  axAsinDataAddpInput: AxAsinDataAddpInput;
}>;


export type NichesByAsinQuery = (
  { __typename?: 'Query' }
  & { asinNicheMetricsAddp: Array<(
    { __typename?: 'AsinNicheMetric' }
    & Pick<AsinNicheMetric, 'nicheId'>
    & { niche?: Maybe<(
      { __typename?: 'Niche' }
      & Pick<Niche, 'nicheTitle'>
    )> }
  )> }
);

export type SaveUserItemsMutationVariables = Exact<{
  input: SaveUserItemsInput;
}>;


export type SaveUserItemsMutation = (
  { __typename?: 'Mutation' }
  & { saveUserItems: (
    { __typename?: 'SaveUserItemsResponse' }
    & Pick<SaveUserItemsResponse, 'validationFailed' | 'validationErrorType'>
  ) }
);

export type SearchNicheSearchTermsQueryVariables = Exact<{
  input?: Maybe<SearchNicheRequest>;
}>;


export type SearchNicheSearchTermsQuery = (
  { __typename?: 'Query' }
  & { searchNiches?: Maybe<(
    { __typename?: 'SearchNicheResponse' }
    & { hits?: Maybe<Array<(
      { __typename?: 'SearchHit' }
      & Pick<SearchHit, 'searchTerm' | 'obfuscatedMarketplaceId'>
      & { nicheHits?: Maybe<Array<Maybe<(
        { __typename?: 'NicheHit' }
        & Pick<NicheHit, 'nicheId' | 'obfuscatedMarketplaceId'>
      )>>> }
    )>> }
  )> }
);

export type SearchPurchaseIntentsQueryVariables = Exact<{
  searchRequest: SearchPurchaseIntentsRequest;
}>;


export type SearchPurchaseIntentsQuery = (
  { __typename?: 'Query' }
  & { searchPurchaseIntents: (
    { __typename?: 'SearchPurchaseIntentsResponse' }
    & { purchaseIntents: Array<Maybe<(
      { __typename?: 'PurchaseIntent' }
      & Pick<PurchaseIntent, 'id' | 'obfuscatedMarketplaceId' | 'title' | 'browseNodeIds' | 'tags'>
      & { metrics: (
        { __typename?: 'PurchaseIntentMetrics' }
        & Pick<PurchaseIntentMetrics, 'annualizedEntitlementT30' | 'topKeywordsT30' | 'keywordCountT30' | 'annualizedEntitlement' | 'topKeywordsT7' | 'keywordCountT7' | 'clickCountT30' | 'impressionCountT30' | 'purchaseRateT30' | 'searchVolumeT30' | 'datasetDate'>
      ) }
    )>> }
  ) }
);


export const AxGetAsinDataAddpDocument = gql`
    query axGetAsinDataAddp($axAsinDataAddpInput: AxAsinDataAddpInput!) {
  axAsinDataAddp(request: $axAsinDataAddpInput) {
    obfuscatedMarketplaceId
    asin
    parentAsin
    productName
    asinImageUrl
    currency
    brand
    category
    launchDate
    asinAge
    averageSellingPriceT90
    averageSellingPriceT360
    totalReviews
    averageCustomerRating
    averageBestSellersRanking
    totalOfferDepthT90
    leafNodeCategory
    pageViewsT7
    length
    weight
    height
    breadth
    weightUom
    dimensionalUom
    productSizeTier
    newOfferMinPriceT90
    newOfferMaxPriceT90
    newOfferAvgDepthT90
    clickCountT360
    purchasedClicksT360
    clickCountT30
    clickCountPrevT30
    clickCountT90
    clickCountPrevT90
    clickCountMom
    clickCountQoq
    primeRate
    productType
    productTypeId
    glProductGroup
    glProductGroupDesc
    fbaFeeT360
    referralFeeT360
    browsePathFromLevel1 {
      browseNodeId
      browseNodeName
    }
    bestSellersRanking {
      category
      rank
    }
    lastUpdated
  }
  asinNicheMetricsAddp(request: $axAsinDataAddpInput) {
    nicheId
    obfuscatedMarketplaceId
    clickCount
    clickShareT90
    clickCountPercentageT90
    searchVolumeGrowthT90
    topSearchTerms {
      searchTermId
      searchTerm
    }
    niche {
      nicheTitle
      referenceAsinImageUrl
      nicheSummary {
        searchVolumeT90
        searchVolumeGrowthT90
        nicheType
        category
      }
    }
  }
  axAsinTrendsAndPdrAddp(request: $axAsinDataAddpInput) {
    asinTrends {
      asin
      obfuscatedMarketplaceId
      datasetDate
      clickCountT7
      averagePriceT7
      totalOfferDepthT7
      reviewCount
      reviewRating
      bestSellerRanking
    }
    positiveCustomerReviewInsights {
      topic
      noOfMentions
      verbatims
    }
    negativeCustomerReviewInsights {
      topic
      noOfMentions
      verbatims
    }
    productStarRatingImpact {
      topic
      starRatingImpact
    }
    pdrTopics {
      name
      positiveReviewInsights {
        noOfMentions
        percentOfMentions
        noOfMentionsParentAsin
        percentOfMentionsParentAsin
        percentOfMentionsCategoryNiche
        childAsinsWithMostMentions {
          asins
          noOfMentions
        }
        childAsinsWithLeastMentions {
          asins
          noOfMentions
        }
        verbatims
        trends {
          datasetDate
          percentOfMentions
          percentOfMentionsParentAsin
          percentOfMentionsCategoryNiche
        }
      }
      negativeReviewInsights {
        noOfMentions
        percentOfMentions
        noOfMentionsParentAsin
        percentOfMentionsParentAsin
        percentOfMentionsCategoryNiche
        childAsinsWithMostMentions {
          asins
          noOfMentions
        }
        childAsinsWithLeastMentions {
          asins
          noOfMentions
        }
        verbatims
        trends {
          datasetDate
          percentOfMentions
          percentOfMentionsParentAsin
          percentOfMentionsCategoryNiche
        }
      }
      starRatingImpact {
        starRatingImpactAsin
        starRatingImpactParentAsin
        starRatingImpactCategoryNiche
      }
      subTopics {
        name
        positiveReviewInsights {
          noOfMentions
          percentOfMentions
          verbatims
        }
        negativeReviewInsights {
          noOfMentions
          percentOfMentions
          verbatims
        }
      }
    }
    lastUpdatedTimeISO8601
  }
}
    `;

export function useAxGetAsinDataAddpQuery(options: Omit<Urql.UseQueryArgs<AxGetAsinDataAddpQueryVariables>, 'query'>) {
  return Urql.useQuery<AxGetAsinDataAddpQuery, AxGetAsinDataAddpQueryVariables>({ query: AxGetAsinDataAddpDocument, ...options });
};
export const AxGetAsinsDocument = gql`
    query axGetAsins($filter: AxAsinFilter!) {
  axAsins(filter: $filter) {
    obfuscatedMarketplaceId
    asin
    productName
    asinImageUrl
    currency
    brand
    category
    launchDate
    clickCount
    clickCountT360
    averageSellingPriceT90
    averageSellingPriceT360
    totalReviews
    averageCustomerRating
    averageBestSellersRanking
    totalOfferDepthT90
    newOfferAvgDepthT90
    pageViewsT7
    pageViewsT7StartDate
    pageViewsT7EndDate
    pageViewsLatest
    pageViewsLatestDate
    isExactMatch
  }
}
    `;

export function useAxGetAsinsQuery(options: Omit<Urql.UseQueryArgs<AxGetAsinsQueryVariables>, 'query'>) {
  return Urql.useQuery<AxGetAsinsQuery, AxGetAsinsQueryVariables>({ query: AxGetAsinsDocument, ...options });
};
export const AxGetAsinsIntegDocument = gql`
    query axGetAsinsInteg($filter: AxAsinFilter!) {
  axAsins(filter: $filter) {
    obfuscatedMarketplaceId
    asin
    productName
    asinImageUrl
    currency
    brand
    category
    launchDate
    clickCount
    clickCountT360
    averageSellingPriceT90
    averageSellingPriceT360
    totalReviews
    averageCustomerRating
    averageBestSellersRanking
    totalOfferDepthT90
    newOfferAvgDepthT90
    pageViewsT7
    pageViewsT7StartDate
    pageViewsT7EndDate
    pageViewsLatest
    pageViewsLatestDate
    isExactMatch
  }
}
    `;

export function useAxGetAsinsIntegQuery(options: Omit<Urql.UseQueryArgs<AxGetAsinsIntegQueryVariables>, 'query'>) {
  return Urql.useQuery<AxGetAsinsIntegQuery, AxGetAsinsIntegQueryVariables>({ query: AxGetAsinsIntegDocument, ...options });
};
export const GetAxLatestIngestionDateDocument = gql`
    query getAxLatestIngestionDate {
  axLatestIngestionDateInfo {
    latestDailyIngestionDate
  }
}
    `;

export function useGetAxLatestIngestionDateQuery(options?: Omit<Urql.UseQueryArgs<GetAxLatestIngestionDateQueryVariables>, 'query'>) {
  return Urql.useQuery<GetAxLatestIngestionDateQuery, GetAxLatestIngestionDateQueryVariables>({ query: GetAxLatestIngestionDateDocument, ...options });
};
export const AxSearchQueryDocument = gql`
    query axSearchQuery($obfuscatedMarketplaceId: String!, $searchText: String!, $pageSize: Int) {
  axSearch(
    obfuscatedMarketplaceId: $obfuscatedMarketplaceId
    searchText: $searchText
    pageSize: $pageSize
  ) {
    searchResults
  }
}
    `;

export function useAxSearchQueryQuery(options: Omit<Urql.UseQueryArgs<AxSearchQueryQueryVariables>, 'query'>) {
  return Urql.useQuery<AxSearchQueryQuery, AxSearchQueryQueryVariables>({ query: AxSearchQueryDocument, ...options });
};
export const BulkIngestAsinMetricsDataDocument = gql`
    mutation BulkIngestAsinMetricsData($input: BulkIngestAsinMetricsRequest!) {
  bulkIngestAsinMetricsData(input: $input) {
    failedItems {
      reason
      asin
      obfuscatedMarketplaceId
    }
  }
}
    `;

export function useBulkIngestAsinMetricsDataMutation() {
  return Urql.useMutation<BulkIngestAsinMetricsDataMutation, BulkIngestAsinMetricsDataMutationVariables>(BulkIngestAsinMetricsDataDocument);
};
export const BulkIngestBrowseTreeDocument = gql`
    mutation BulkIngestBrowseTree($input: BulkIngestBrowseTreeRequest!) {
  bulkIngestBrowseTree(input: $input) {
    failedItems {
      reason
      browseNodeId
      obfuscatedMarketplaceId
    }
  }
}
    `;

export function useBulkIngestBrowseTreeMutation() {
  return Urql.useMutation<BulkIngestBrowseTreeMutation, BulkIngestBrowseTreeMutationVariables>(BulkIngestBrowseTreeDocument);
};
export const BulkIngestMerchantInfoDataDocument = gql`
    mutation BulkIngestMerchantInfoData($input: BulkIngestMerchantInfoRequest!) {
  bulkIngestMerchantInfoData(input: $input) {
    failedItems {
      reason
      obfuscatedMerchantId
      obfuscatedMarketplaceId
    }
  }
}
    `;

export function useBulkIngestMerchantInfoDataMutation() {
  return Urql.useMutation<BulkIngestMerchantInfoDataMutation, BulkIngestMerchantInfoDataMutationVariables>(BulkIngestMerchantInfoDataDocument);
};
export const BulkIngestNicheMetricsDataDocument = gql`
    mutation BulkIngestNicheMetricsData($input: BulkIngestNicheMetricsRequest!) {
  bulkIngestNicheMetricsData(input: $input) {
    failedItems {
      reason
      nicheId
      obfuscatedMarketplaceId
    }
  }
}
    `;

export function useBulkIngestNicheMetricsDataMutation() {
  return Urql.useMutation<BulkIngestNicheMetricsDataMutation, BulkIngestNicheMetricsDataMutationVariables>(BulkIngestNicheMetricsDataDocument);
};
export const BulkIngestNichePdrDataDocument = gql`
    mutation BulkIngestNichePdrData($input: BulkIngestNichePdrRequest!) {
  bulkIngestNichePdrData(input: $input) {
    failedItems {
      nicheId
      obfuscatedMarketplaceId
      reason
    }
  }
}
    `;

export function useBulkIngestNichePdrDataMutation() {
  return Urql.useMutation<BulkIngestNichePdrDataMutation, BulkIngestNichePdrDataMutationVariables>(BulkIngestNichePdrDataDocument);
};
export const BulkIngestNichePurchaseDriverDataDocument = gql`
    mutation BulkIngestNichePurchaseDriverData($input: BulkIngestNichePurchaseDriversRequest!) {
  bulkIngestNichePurchaseDriverData(input: $input) {
    failedItems {
      nicheId
      obfuscatedMarketplaceId
      reason
    }
  }
}
    `;

export function useBulkIngestNichePurchaseDriverDataMutation() {
  return Urql.useMutation<BulkIngestNichePurchaseDriverDataMutation, BulkIngestNichePurchaseDriverDataMutationVariables>(BulkIngestNichePurchaseDriverDataDocument);
};
export const BulkIngestNicheTrendsDataDocument = gql`
    mutation BulkIngestNicheTrendsData($input: BulkIngestNicheTrendsRequest!) {
  bulkIngestNicheTrendsData(input: $input) {
    failedItems {
      nicheId
      obfuscatedMarketplaceId
      datasetDate
      reason
    }
  }
}
    `;

export function useBulkIngestNicheTrendsDataMutation() {
  return Urql.useMutation<BulkIngestNicheTrendsDataMutation, BulkIngestNicheTrendsDataMutationVariables>(BulkIngestNicheTrendsDataDocument);
};
export const BulkIngestPurchaseIntentDataDocument = gql`
    mutation bulkIngestPurchaseIntentData($input: BulkIngestPurchaseIntentRequest!) {
  bulkIngestPurchaseIntentData(input: $input) {
    failedItems {
      id
      obfuscatedMarketplaceId
      reason
    }
  }
}
    `;

export function useBulkIngestPurchaseIntentDataMutation() {
  return Urql.useMutation<BulkIngestPurchaseIntentDataMutation, BulkIngestPurchaseIntentDataMutationVariables>(BulkIngestPurchaseIntentDataDocument);
};
export const BulkIngestSearchTermMetricsDataDocument = gql`
    mutation BulkIngestSearchTermMetricsData($input: BulkIngestSearchTermMetricsRequest!) {
  bulkIngestSearchTermMetricsData(input: $input) {
    failedItems {
      reason
      searchTermId
      obfuscatedMarketplaceId
    }
  }
}
    `;

export function useBulkIngestSearchTermMetricsDataMutation() {
  return Urql.useMutation<BulkIngestSearchTermMetricsDataMutation, BulkIngestSearchTermMetricsDataMutationVariables>(BulkIngestSearchTermMetricsDataDocument);
};
export const BulkIngestTrendsMetricsDataDocument = gql`
    mutation BulkIngestTrendsMetricsData($input: BulkIngestTrendsMetricsRequest!) {
  bulkIngestTrendsMetricsData(input: $input) {
    failedItems {
      nicheId
      obfuscatedMarketplaceId
      datasetDate
      reason
    }
  }
}
    `;

export function useBulkIngestTrendsMetricsDataMutation() {
  return Urql.useMutation<BulkIngestTrendsMetricsDataMutation, BulkIngestTrendsMetricsDataMutationVariables>(BulkIngestTrendsMetricsDataDocument);
};
export const DeleteOldIndicesDocument = gql`
    mutation DeleteOldIndices($input: DeleteOldIndicesRequest) {
  deleteOldIndices(input: $input) {
    failure
  }
}
    `;

export function useDeleteOldIndicesMutation() {
  return Urql.useMutation<DeleteOldIndicesMutation, DeleteOldIndicesMutationVariables>(DeleteOldIndicesDocument);
};
export const DeleteUserSavedItemsDocument = gql`
    mutation DeleteUserSavedItems($input: DeleteUserSavedItemsInput!) {
  deleteUserSavedItems(input: $input) {
    validationFailed
    validationErrorType
  }
}
    `;

export function useDeleteUserSavedItemsMutation() {
  return Urql.useMutation<DeleteUserSavedItemsMutation, DeleteUserSavedItemsMutationVariables>(DeleteUserSavedItemsDocument);
};
export const FlipAliasDocument = gql`
    mutation FlipAlias($input: FlipAliasRequest!) {
  flipAlias(input: $input) {
    failure
  }
}
    `;

export function useFlipAliasMutation() {
  return Urql.useMutation<FlipAliasMutation, FlipAliasMutationVariables>(FlipAliasDocument);
};
export const GetBrowseTreeChildrenDocument = gql`
    query getBrowseTreeChildren($browseNodeId: String, $obfuscatedMarketplaceId: String!) {
  browseTreeChildren(
    browseNodeId: $browseNodeId
    obfuscatedMarketplaceId: $obfuscatedMarketplaceId
  ) {
    browseNodeId
    browseNodeName
  }
}
    `;

export function useGetBrowseTreeChildrenQuery(options: Omit<Urql.UseQueryArgs<GetBrowseTreeChildrenQueryVariables>, 'query'>) {
  return Urql.useQuery<GetBrowseTreeChildrenQuery, GetBrowseTreeChildrenQueryVariables>({ query: GetBrowseTreeChildrenDocument, ...options });
};
export const GetLandingPageInfoDocument = gql`
    query getLandingPageInfo($obfuscatedMarketplaceId: String!) {
  topMerchantNiches: merchantInfoByPartnerId(
    obfuscatedMarketplaceId: $obfuscatedMarketplaceId
  ) {
    obfuscatedMerchantId
    obfuscatedMarketplaceId
    merchantNiches {
      nicheId
      nicheTitle
      obfuscatedMarketplaceId
      referenceAsinImageUrl
      totalAsinClickShare
    }
  }
  exampleNiches: topPerformanceNiches(
    obfuscatedMarketplaceId: $obfuscatedMarketplaceId
    useT180MetricsQuery: true
  ) {
    nicheId
    obfuscatedMarketplaceId
    nicheTitle
    referenceAsinImageUrl
    currency
    nicheSummary {
      searchVolumeGrowthT180
      searchVolumeGrowthT180Trending
      minimumAverageUnitsSoldT180
      maximumAverageUnitsSoldT180
      averageUnitsSoldT180Trending
    }
    highlightedTrendsMetrics {
      datasetDate
      productCount
      averagePriceT7
      productCountT90
      avgSellingPriceT7
    }
  }
  topTrendingNiches: trendingNiches(
    obfuscatedMarketplaceId: $obfuscatedMarketplaceId
    filter: {metric: SEARCH_VOLUME_GROWTH_T90_DIFF, sizeOfReults: 2, trendingType: TOP}
  ) {
    nicheId
    obfuscatedMarketplaceId
    nicheTitle
    referenceAsinImageUrl
    currency
    nicheSummary {
      searchVolumeGrowthT90
      searchVolumeGrowthT90Diff
      searchVolumeGrowthT90LastWeek
    }
  }
  downTrendingNiches: trendingNiches(
    obfuscatedMarketplaceId: $obfuscatedMarketplaceId
    filter: {metric: SEARCH_VOLUME_GROWTH_T90_DIFF, sizeOfReults: 2, trendingType: DOWN}
  ) {
    nicheId
    obfuscatedMarketplaceId
    nicheTitle
    referenceAsinImageUrl
    currency
    nicheSummary {
      searchVolumeGrowthT90
      searchVolumeGrowthT90Diff
      searchVolumeGrowthT90LastWeek
    }
  }
  nichesWithMostNegativeMentions: trendingNichesByPdrMetrics(
    obfuscatedMarketplaceId: $obfuscatedMarketplaceId
    filter: {pdrMetric: MOST_NEGATIVE_MENTIONS, sizeOfResults: 3, trendingType: TOP}
  ) {
    nicheId
    nicheTitle
    obfuscatedMarketplaceId
    referenceAsinImageUrl
    pdrTopics {
      name
      negativeReviewInsights {
        percentOfMentions
      }
    }
  }
}
    `;

export function useGetLandingPageInfoQuery(options: Omit<Urql.UseQueryArgs<GetLandingPageInfoQueryVariables>, 'query'>) {
  return Urql.useQuery<GetLandingPageInfoQuery, GetLandingPageInfoQueryVariables>({ query: GetLandingPageInfoDocument, ...options });
};
export const GetLandingPageInfoWithPurchaseDriversDocument = gql`
    query getLandingPageInfoWithPurchaseDrivers($obfuscatedMarketplaceId: String!) {
  topMerchantNiches: merchantInfoByPartnerId(
    obfuscatedMarketplaceId: $obfuscatedMarketplaceId
  ) {
    obfuscatedMerchantId
    obfuscatedMarketplaceId
    merchantNiches {
      nicheId
      nicheTitle
      obfuscatedMarketplaceId
      referenceAsinImageUrl
      totalAsinClickShare
    }
  }
  exampleNiches: topPerformanceNiches(
    obfuscatedMarketplaceId: $obfuscatedMarketplaceId
    useT180MetricsQuery: true
  ) {
    nicheId
    obfuscatedMarketplaceId
    nicheTitle
    referenceAsinImageUrl
    currency
    nicheSummary {
      searchVolumeGrowthT180
      searchVolumeGrowthT180Trending
      minimumAverageUnitsSoldT180
      maximumAverageUnitsSoldT180
      averageUnitsSoldT180Trending
    }
    highlightedTrendsMetrics {
      datasetDate
      productCount
      averagePriceT7
      productCountT90
      avgSellingPriceT7
    }
  }
  topTrendingNiches: trendingNiches(
    obfuscatedMarketplaceId: $obfuscatedMarketplaceId
    filter: {metric: SEARCH_VOLUME_GROWTH_T90_DIFF, sizeOfReults: 2, trendingType: TOP}
  ) {
    nicheId
    obfuscatedMarketplaceId
    nicheTitle
    referenceAsinImageUrl
    currency
    nicheSummary {
      searchVolumeGrowthT90
      searchVolumeGrowthT90Diff
      searchVolumeGrowthT90LastWeek
    }
  }
  downTrendingNiches: trendingNiches(
    obfuscatedMarketplaceId: $obfuscatedMarketplaceId
    filter: {metric: SEARCH_VOLUME_GROWTH_T90_DIFF, sizeOfReults: 2, trendingType: DOWN}
  ) {
    nicheId
    obfuscatedMarketplaceId
    nicheTitle
    referenceAsinImageUrl
    currency
    nicheSummary {
      searchVolumeGrowthT90
      searchVolumeGrowthT90Diff
      searchVolumeGrowthT90LastWeek
    }
  }
  nichesWithMostNegativeMentions: trendingNichesByPdrMetrics(
    obfuscatedMarketplaceId: $obfuscatedMarketplaceId
    filter: {pdrMetric: MOST_NEGATIVE_MENTIONS, sizeOfResults: 3, trendingType: TOP}
  ) {
    nicheId
    nicheTitle
    obfuscatedMarketplaceId
    referenceAsinImageUrl
    pdrTopics {
      name
      negativeReviewInsights {
        percentOfMentions
      }
    }
  }
  nichesWithHighestPurchaseDriver: nichePurchaseDriverRecommendations(
    obfuscatedMarketplaceId: $obfuscatedMarketplaceId
  ) {
    nicheId
    nicheTitle
    obfuscatedMarketplaceId
    purchaseDriver {
      feature
      impact
    }
    nicheImageUrl
  }
}
    `;

export function useGetLandingPageInfoWithPurchaseDriversQuery(options: Omit<Urql.UseQueryArgs<GetLandingPageInfoWithPurchaseDriversQueryVariables>, 'query'>) {
  return Urql.useQuery<GetLandingPageInfoWithPurchaseDriversQuery, GetLandingPageInfoWithPurchaseDriversQueryVariables>({ query: GetLandingPageInfoWithPurchaseDriversDocument, ...options });
};
export const GetLendingOfferDetailsDocument = gql`
    query getLendingOfferDetails($obfuscatedMarketplaceId: String!, $partnerAccountId: String) {
  lendingOfferDetails(
    obfuscatedMarketplaceId: $obfuscatedMarketplaceId
    partnerAccountId: $partnerAccountId
  ) {
    isContentAvailable
    lendingOfferDetails {
      maxLendingOffer
      currency
    }
  }
}
    `;

export function useGetLendingOfferDetailsQuery(options: Omit<Urql.UseQueryArgs<GetLendingOfferDetailsQueryVariables>, 'query'>) {
  return Urql.useQuery<GetLendingOfferDetailsQuery, GetLendingOfferDetailsQueryVariables>({ query: GetLendingOfferDetailsDocument, ...options });
};
export const GetMerchantInfoDocument = gql`
    query getMerchantInfo($merchantInfo: MerchantInfoRequest!) {
  merchantInfo(request: $merchantInfo) {
    obfuscatedMerchantId
    obfuscatedMarketplaceId
    browsePaths {
      rootBrowseNode {
        browseNodeId
        browseNodeName
      }
      level1BrowseNode {
        browseNodeId
        browseNodeName
      }
      level2BrowseNode {
        browseNodeId
        browseNodeName
      }
      level3BrowseNode {
        browseNodeId
        browseNodeName
      }
      level4BrowseNode {
        browseNodeId
        browseNodeName
      }
    }
  }
}
    `;

export function useGetMerchantInfoQuery(options: Omit<Urql.UseQueryArgs<GetMerchantInfoQueryVariables>, 'query'>) {
  return Urql.useQuery<GetMerchantInfoQuery, GetMerchantInfoQueryVariables>({ query: GetMerchantInfoDocument, ...options });
};
export const GetMerchantInfoByPartnerIdDocument = gql`
    query getMerchantInfoByPartnerId($obfuscatedMarketplaceId: String!, $partnerAccountId: String) {
  merchantInfoByPartnerId(
    obfuscatedMarketplaceId: $obfuscatedMarketplaceId
    partnerAccountId: $partnerAccountId
  ) {
    obfuscatedMerchantId
    obfuscatedMarketplaceId
    merchantNiches {
      nicheId
      nicheTitle
      obfuscatedMarketplaceId
      referenceAsinImageUrl
      totalAsinClickShare
    }
  }
}
    `;

export function useGetMerchantInfoByPartnerIdQuery(options: Omit<Urql.UseQueryArgs<GetMerchantInfoByPartnerIdQueryVariables>, 'query'>) {
  return Urql.useQuery<GetMerchantInfoByPartnerIdQuery, GetMerchantInfoByPartnerIdQueryVariables>({ query: GetMerchantInfoByPartnerIdDocument, ...options });
};
export const GetNicheDocument = gql`
    query getNiche($nicheInput: NicheInput!) {
  niche(request: $nicheInput) {
    nicheId
    obfuscatedMarketplaceId
    nicheTitle
    referenceAsinImageUrl
    currency
    nicheBrowsePath {
      browseNodeId
      browseNodeName
    }
    nicheSummary {
      searchVolumeT90
      searchVolumeGrowthT90
      searchVolumeT360
      searchVolumeGrowthT180
      searchVolumeGrowthT360
      minimumUnitsSoldT90
      maximumUnitsSoldT90
      minimumUnitsSoldT360
      maximumUnitsSoldT360
      minimumAverageUnitsSoldT360
      maximumAverageUnitsSoldT360
      minimumPrice
      maximumPrice
      salesPotentialScore
      productCount
      returnRateT360
      avgPrice
      avgPriceT360
      nicheType
      adSpendPostLaunch90d
      glanceViewPostLaunch90d
      quantityShippedPostLaunch90d
      purchaseConversionRatePostLaunch90d
      totalFeesT365
      totalFeesNonPeakT365
      totalFeesPeakT365
      amazonFeesT365
      amazonFeesNonPeakT365
      amazonFeesPeakT365
      referralFeeT365
      referralFeeNonPeakT365
      referralFeePeakT365
      variableClosingFeeT365
      variableClosingFeeNonPeakT365
      variableClosingFeePeakT365
      fixedClosingFeeT365
      fixedClosingFeeNonPeakT365
      fixedClosingFeePeakT365
      fulfillmentFeesT365
      fulfillmentFeesNonPeakT365
      fulfillmentFeesPeakT365
      fbaFeeT365
      fbaFeeNonPeakT365
      fbaFeePeakT365
      digitalServicesFeeT365
      digitalServicesFeeNonPeakT365
      digitalServicesFeePeakT365
      storageFeesT365
      storageFeesNonPeakT365
      storageFeesPeakT365
      monthlyStorageFeeT365
      monthlyStorageFeeNonPeakT365
      monthlyStorageFeePeakT365
      longtermStorageFeeT365
      longtermStorageFeeNonPeakT365
      longtermStorageFeePeakT365
      refundFeeT365
      refundFeeNonPeakT365
      refundFeePeakT365
    }
    launchPotential {
      productCount {
        currentValue
        qoq
        yoy
      }
      sponsoredProductsPercentage {
        currentValue
        qoq
        yoy
      }
      sponsoredProductsPercentageT360 {
        currentValue
        qoq
        yoy
      }
      primeProductsPercentage {
        currentValue
        qoq
        yoy
      }
      primeProductsPercentageT360 {
        currentValue
        qoq
        yoy
      }
      top5ProductsClickShare {
        currentValue
        qoq
        yoy
      }
      top5ProductsClickShareT360 {
        currentValue
        qoq
        yoy
      }
      top5BrandsClickShare {
        currentValue
        qoq
        yoy
      }
      top5BrandsClickShareT360 {
        currentValue
        qoq
        yoy
      }
      top20ProductsClickShare {
        currentValue
        qoq
        yoy
      }
      top20ProductsClickShareT360 {
        currentValue
        qoq
        yoy
      }
      top20BrandsClickShare {
        currentValue
        qoq
        yoy
      }
      top20BrandsClickShareT360 {
        currentValue
        qoq
        yoy
      }
      avgBestSellerRank {
        currentValue
        qoq
        yoy
      }
      avgProductPrice {
        currentValue
        qoq
        yoy
      }
      avgReviewCount {
        currentValue
        qoq
        yoy
      }
      avgReviewRating {
        currentValue
        qoq
        yoy
      }
      brandCount {
        currentValue
        qoq
        yoy
      }
      brandCountT360 {
        currentValue
        qoq
        yoy
      }
      sellingPartnerCount {
        currentValue
        qoq
        yoy
      }
      sellingPartnerCountT360 {
        currentValue
        qoq
        yoy
      }
      avgBrandAge {
        currentValue
        qoq
        yoy
      }
      avgBrandAgeT360 {
        currentValue
        qoq
        yoy
      }
      avgSellingPartnerAge {
        currentValue
        qoq
        yoy
      }
      newProductsLaunchedT180 {
        currentValue
        qoq
        yoy
      }
      successfulLaunchesT90 {
        currentValue
        qoq
        yoy
      }
      successfulLaunchesT180 {
        currentValue
        qoq
        yoy
      }
      newProductsLaunchedT360 {
        currentValue
        qoq
        yoy
      }
      successfulLaunchesT360 {
        currentValue
        qoq
        yoy
      }
      avgOOSRate {
        currentValue
        qoq
        yoy
      }
      avgOOSRateT360 {
        currentValue
        qoq
        yoy
      }
      avgDetailPageQuality {
        currentValue
        qoq
        yoy
      }
    }
    asinMetrics(request: $nicheInput) {
      asin
      asinTitle
      asinImageUrl
      avgPrice
      avgPriceT360
      brand
      category
      launchDate
      clickCount
      clickShareT90
      currency
      customerRating
      bestSellersRanking
      avgSellerVendorCount
      totalReviews
      clickCountT360
      clickShareT360
      avgSellerVendorCountT360
    }
    searchTermMetrics(request: $nicheInput) {
      searchTermId
      searchTerm
      searchConversionRate
      searchVolumeT90
      searchVolumeQoq
      searchVolumeYoy
      searchVolumeT360
      searchVolumeGrowthT180
      searchVolumeGrowthT360Yoy
      searchConversionRateT360
      clickShare
      clickShareT360
      topClickedProducts {
        asin
        asinTitle
        asinImageUrl
        obfuscatedMarketplaceId
      }
    }
    trendsMetrics(request: $nicheInput) {
      datasetDate
      searchVolumeT7
      productCount
      averagePriceT7
      searchConversionRateT7
      sellingPartnerCount
      brandCount
      productCountT90
      avgSellingPriceT7
      sellingPartnerCountT7
      brandCountT7
      primeProductCountT7
      sponsoredProductCountT7
      avgOosRateT7
      newProductCountT90
      successLaunchProductCountT90
      avgRatingsOfProducts
      avgReviewCountOfProducts
      avgBestSellersRank
      top5ProductsClickShareT7
      top20ProductsClickShareT7
      top5BrandClickShareT7
      top20BrandClickShareT7
      avgBrandAgeInDays
      avgSellingPartnerAgeInDays
    }
    nichePdr(request: $nicheInput) {
      positiveCustomerReviewInsights {
        topic
        percentOfMentions
        verbatims
      }
      negativeCustomerReviewInsights {
        topic
        percentOfMentions
        verbatims
      }
      productStarRatingImpact {
        topic
        starRatingImpactTop25PercentProducts
        starRatingImpactAllProducts
      }
      pdrTopics {
        name
        positiveReviewInsights {
          percentOfMentions
          verbatims
          trends {
            datasetDate
            percentOfMentionsAllProducts
            percentOfMentionsTop25PercentProducts
          }
        }
        negativeReviewInsights {
          percentOfMentions
          verbatims
          trends {
            datasetDate
            percentOfMentionsAllProducts
            percentOfMentionsTop25PercentProducts
          }
        }
        starRatingImpact {
          starRatingImpactAllProducts
          starRatingImpactTop25PercentProducts
        }
        returnsInsights {
          percentOfMentions
          trends {
            datasetDate
            percentOfMentions
          }
        }
        subTopics {
          name
          positiveReviewInsights {
            percentOfMentions
            verbatims
          }
          negativeReviewInsights {
            percentOfMentions
            verbatims
          }
        }
      }
      lastUpdatedTimeISO8601
    }
    lastUpdatedTimeISO8601
  }
}
    `;

export function useGetNicheQuery(options: Omit<Urql.UseQueryArgs<GetNicheQueryVariables>, 'query'>) {
  return Urql.useQuery<GetNicheQuery, GetNicheQueryVariables>({ query: GetNicheDocument, ...options });
};
export const GetNichePurchaseDriversDocument = gql`
    query GetNichePurchaseDrivers($input: NicheInput!) {
  nichePurchaseDrivers(request: $input) {
    lastUpdatedTimeISO8601
    positiveDrivers {
      feature
      impact
    }
    negativeDrivers {
      feature
      impact
    }
  }
}
    `;

export function useGetNichePurchaseDriversQuery(options: Omit<Urql.UseQueryArgs<GetNichePurchaseDriversQueryVariables>, 'query'>) {
  return Urql.useQuery<GetNichePurchaseDriversQuery, GetNichePurchaseDriversQueryVariables>({ query: GetNichePurchaseDriversDocument, ...options });
};
export const GetNichePurchaseDriverRecommendationsDocument = gql`
    query getNichePurchaseDriverRecommendations($obfuscatedMarketplaceId: String!, $partnerAccountId: String) {
  nichePurchaseDriverRecommendations(
    obfuscatedMarketplaceId: $obfuscatedMarketplaceId
    partnerAccountId: $partnerAccountId
  ) {
    nicheId
    nicheTitle
    obfuscatedMarketplaceId
    purchaseDriver {
      feature
      impact
    }
    nicheImageUrl
  }
}
    `;

export function useGetNichePurchaseDriverRecommendationsQuery(options: Omit<Urql.UseQueryArgs<GetNichePurchaseDriverRecommendationsQueryVariables>, 'query'>) {
  return Urql.useQuery<GetNichePurchaseDriverRecommendationsQuery, GetNichePurchaseDriverRecommendationsQueryVariables>({ query: GetNichePurchaseDriverRecommendationsDocument, ...options });
};
export const GetNicheWithPurchaseDriversDocument = gql`
    query getNicheWithPurchaseDrivers($nicheInput: NicheInput!) {
  niche(request: $nicheInput) {
    nicheId
    obfuscatedMarketplaceId
    nicheTitle
    referenceAsinImageUrl
    currency
    nicheBrowsePath {
      browseNodeId
      browseNodeName
    }
    nicheSummary {
      searchVolumeT90
      searchVolumeGrowthT90
      searchVolumeT360
      searchVolumeGrowthT180
      searchVolumeGrowthT360
      minimumUnitsSoldT90
      maximumUnitsSoldT90
      minimumUnitsSoldT360
      maximumUnitsSoldT360
      minimumAverageUnitsSoldT360
      maximumAverageUnitsSoldT360
      minimumPrice
      maximumPrice
      salesPotentialScore
      productCount
      returnRateT360
      avgPrice
      avgPriceT360
      nicheType
    }
    launchPotential {
      productCount {
        currentValue
        qoq
        yoy
      }
      sponsoredProductsPercentage {
        currentValue
        qoq
        yoy
      }
      sponsoredProductsPercentageT360 {
        currentValue
        qoq
        yoy
      }
      primeProductsPercentage {
        currentValue
        qoq
        yoy
      }
      primeProductsPercentageT360 {
        currentValue
        qoq
        yoy
      }
      top5ProductsClickShare {
        currentValue
        qoq
        yoy
      }
      top5ProductsClickShareT360 {
        currentValue
        qoq
        yoy
      }
      top5BrandsClickShare {
        currentValue
        qoq
        yoy
      }
      top5BrandsClickShareT360 {
        currentValue
        qoq
        yoy
      }
      top20ProductsClickShare {
        currentValue
        qoq
        yoy
      }
      top20ProductsClickShareT360 {
        currentValue
        qoq
        yoy
      }
      top20BrandsClickShare {
        currentValue
        qoq
        yoy
      }
      top20BrandsClickShareT360 {
        currentValue
        qoq
        yoy
      }
      avgBestSellerRank {
        currentValue
        qoq
        yoy
      }
      avgProductPrice {
        currentValue
        qoq
        yoy
      }
      avgReviewCount {
        currentValue
        qoq
        yoy
      }
      avgReviewRating {
        currentValue
        qoq
        yoy
      }
      brandCount {
        currentValue
        qoq
        yoy
      }
      brandCountT360 {
        currentValue
        qoq
        yoy
      }
      sellingPartnerCount {
        currentValue
        qoq
        yoy
      }
      sellingPartnerCountT360 {
        currentValue
        qoq
        yoy
      }
      avgBrandAge {
        currentValue
        qoq
        yoy
      }
      avgBrandAgeT360 {
        currentValue
        qoq
        yoy
      }
      avgSellingPartnerAge {
        currentValue
        qoq
        yoy
      }
      newProductsLaunchedT180 {
        currentValue
        qoq
        yoy
      }
      successfulLaunchesT90 {
        currentValue
        qoq
        yoy
      }
      successfulLaunchesT180 {
        currentValue
        qoq
        yoy
      }
      newProductsLaunchedT360 {
        currentValue
        qoq
        yoy
      }
      successfulLaunchesT360 {
        currentValue
        qoq
        yoy
      }
      avgOOSRate {
        currentValue
        qoq
        yoy
      }
      avgOOSRateT360 {
        currentValue
        qoq
        yoy
      }
      avgDetailPageQuality {
        currentValue
        qoq
        yoy
      }
    }
    asinMetrics(request: $nicheInput) {
      asin
      asinTitle
      asinImageUrl
      avgPrice
      avgPriceT360
      brand
      category
      launchDate
      clickCount
      clickShareT90
      currency
      customerRating
      bestSellersRanking
      avgSellerVendorCount
      totalReviews
      clickCountT360
      clickShareT360
      avgSellerVendorCountT360
    }
    searchTermMetrics(request: $nicheInput) {
      searchTermId
      searchTerm
      searchConversionRate
      searchVolumeT90
      searchVolumeQoq
      searchVolumeYoy
      searchVolumeT360
      searchVolumeGrowthT180
      searchVolumeGrowthT360Yoy
      searchConversionRateT360
      clickShare
      clickShareT360
      topClickedProducts {
        asin
        asinTitle
        asinImageUrl
        obfuscatedMarketplaceId
      }
    }
    trendsMetrics(request: $nicheInput) {
      datasetDate
      searchVolumeT7
      productCount
      averagePriceT7
      searchConversionRateT7
      sellingPartnerCount
      brandCount
    }
    nichePdr(request: $nicheInput) {
      positiveCustomerReviewInsights {
        topic
        percentOfMentions
        verbatims
      }
      negativeCustomerReviewInsights {
        topic
        percentOfMentions
        verbatims
      }
      productStarRatingImpact {
        topic
        starRatingImpactTop25PercentProducts
        starRatingImpactAllProducts
      }
      pdrTopics {
        name
        positiveReviewInsights {
          percentOfMentions
          verbatims
          trends {
            datasetDate
            percentOfMentionsAllProducts
            percentOfMentionsTop25PercentProducts
          }
        }
        negativeReviewInsights {
          percentOfMentions
          verbatims
          trends {
            datasetDate
            percentOfMentionsAllProducts
            percentOfMentionsTop25PercentProducts
          }
        }
        starRatingImpact {
          starRatingImpactAllProducts
          starRatingImpactTop25PercentProducts
        }
        returnsInsights {
          percentOfMentions
          trends {
            datasetDate
            percentOfMentions
          }
        }
        subTopics {
          name
          positiveReviewInsights {
            percentOfMentions
            verbatims
          }
          negativeReviewInsights {
            percentOfMentions
            verbatims
          }
        }
      }
      lastUpdatedTimeISO8601
    }
    lastUpdatedTimeISO8601
  }
  nichePurchaseDrivers(request: $nicheInput) {
    lastUpdatedTimeISO8601
    positiveDrivers {
      feature
      impact
    }
    negativeDrivers {
      feature
      impact
    }
  }
}
    `;

export function useGetNicheWithPurchaseDriversQuery(options: Omit<Urql.UseQueryArgs<GetNicheWithPurchaseDriversQueryVariables>, 'query'>) {
  return Urql.useQuery<GetNicheWithPurchaseDriversQuery, GetNicheWithPurchaseDriversQueryVariables>({ query: GetNicheWithPurchaseDriversDocument, ...options });
};
export const GetNichesDocument = gql`
    query getNiches($filter: NicheFilter!, $useNewQuery: Boolean, $searchImprovementsEnabled: Boolean) {
  niches(
    filter: $filter
    useNewQuery: $useNewQuery
    searchImprovementsEnabled: $searchImprovementsEnabled
  ) {
    nicheId
    obfuscatedMarketplaceId
    nicheTitle
    referenceAsinImageUrl
    currency
    nicheSummary {
      searchVolumeT90
      searchVolumeGrowthT90
      searchVolumeT360
      searchVolumeGrowthT180
      searchVolumeGrowthT360
      minimumUnitsSoldT90
      maximumUnitsSoldT90
      minimumUnitsSoldT360
      maximumUnitsSoldT360
      minimumAverageUnitsSoldT360
      maximumAverageUnitsSoldT360
      minimumPrice
      maximumPrice
      salesPotentialScore
      productCount
      avgPrice
      avgPriceT360
      demand
      category
      nicheType
      returnRateT360
    }
    topSearchTermMetrics {
      searchTerm
    }
  }
}
    `;

export function useGetNichesQuery(options: Omit<Urql.UseQueryArgs<GetNichesQueryVariables>, 'query'>) {
  return Urql.useQuery<GetNichesQuery, GetNichesQueryVariables>({ query: GetNichesDocument, ...options });
};
export const GetPurchaseIntentDocument = gql`
    query getPurchaseIntent($purchaseIntentInput: PurchaseIntentInput!) {
  purchaseIntent(request: $purchaseIntentInput) {
    id
    obfuscatedMarketplaceId
    title
    browseNodeIds
    tags
    metrics {
      annualizedEntitlementT30
      topKeywordsT30
      keywordCountT30
      clickCountT30
      impressionCountT30
      purchaseRateT30
      searchVolumeT30
      datasetDate
    }
  }
}
    `;

export function useGetPurchaseIntentQuery(options: Omit<Urql.UseQueryArgs<GetPurchaseIntentQueryVariables>, 'query'>) {
  return Urql.useQuery<GetPurchaseIntentQuery, GetPurchaseIntentQueryVariables>({ query: GetPurchaseIntentDocument, ...options });
};
export const GetStatsDocument = gql`
    query GetStats {
  getStats {
    esStats {
      dataLastUpdatedDate
      dataAgeInDays
      dataAgeInHours
      aliasIndexMappings {
        aliasName
        indexName
      }
    }
  }
}
    `;

export function useGetStatsQuery(options?: Omit<Urql.UseQueryArgs<GetStatsQueryVariables>, 'query'>) {
  return Urql.useQuery<GetStatsQuery, GetStatsQueryVariables>({ query: GetStatsDocument, ...options });
};
export const GetTopPerformanceNichesDocument = gql`
    query getTopPerformanceNiches($obfuscatedMarketplaceId: String!, $partnerAccountId: String) {
  topPerformanceNiches(
    obfuscatedMarketplaceId: $obfuscatedMarketplaceId
    partnerAccountId: $partnerAccountId
    useT180MetricsQuery: false
  ) {
    nicheId
    obfuscatedMarketplaceId
    nicheTitle
    referenceAsinImageUrl
    currency
    nicheSummary {
      searchVolumeGrowthT360
      searchVolumeGrowthT360Trending
      minimumAverageUnitsSoldT360
      maximumAverageUnitsSoldT360
      averageUnitsSoldT360Trending
    }
    highlightedTrendsMetrics {
      datasetDate
      productCount
      averagePriceT7
      productCountT90
      avgSellingPriceT7
    }
  }
}
    `;

export function useGetTopPerformanceNichesQuery(options: Omit<Urql.UseQueryArgs<GetTopPerformanceNichesQueryVariables>, 'query'>) {
  return Urql.useQuery<GetTopPerformanceNichesQuery, GetTopPerformanceNichesQueryVariables>({ query: GetTopPerformanceNichesDocument, ...options });
};
export const GetTopPerformanceNichesT180Document = gql`
    query getTopPerformanceNichesT180($obfuscatedMarketplaceId: String!, $partnerAccountId: String) {
  topPerformanceNiches(
    obfuscatedMarketplaceId: $obfuscatedMarketplaceId
    partnerAccountId: $partnerAccountId
    useT180MetricsQuery: true
  ) {
    nicheId
    obfuscatedMarketplaceId
    nicheTitle
    referenceAsinImageUrl
    currency
    nicheSummary {
      searchVolumeGrowthT180
      searchVolumeGrowthT180Trending
      minimumAverageUnitsSoldT180
      maximumAverageUnitsSoldT180
      averageUnitsSoldT180Trending
    }
    highlightedTrendsMetrics {
      datasetDate
      productCount
      averagePriceT7
      productCountT90
      avgSellingPriceT7
    }
  }
}
    `;

export function useGetTopPerformanceNichesT180Query(options: Omit<Urql.UseQueryArgs<GetTopPerformanceNichesT180QueryVariables>, 'query'>) {
  return Urql.useQuery<GetTopPerformanceNichesT180Query, GetTopPerformanceNichesT180QueryVariables>({ query: GetTopPerformanceNichesT180Document, ...options });
};
export const GetTrendingNichesDocument = gql`
    query getTrendingNiches($obfuscatedMarketplaceId: String!, $filter: TrendingFilter!, $partnerAccountId: String) {
  trendingNiches(
    obfuscatedMarketplaceId: $obfuscatedMarketplaceId
    filter: $filter
    partnerAccountId: $partnerAccountId
  ) {
    nicheId
    obfuscatedMarketplaceId
    nicheTitle
    referenceAsinImageUrl
    currency
    nicheSummary {
      searchVolumeGrowthT90
      searchVolumeGrowthT90Diff
      searchVolumeGrowthT90LastWeek
    }
  }
}
    `;

export function useGetTrendingNichesQuery(options: Omit<Urql.UseQueryArgs<GetTrendingNichesQueryVariables>, 'query'>) {
  return Urql.useQuery<GetTrendingNichesQuery, GetTrendingNichesQueryVariables>({ query: GetTrendingNichesDocument, ...options });
};
export const GetTrendingNichesByPdrMetricsDocument = gql`
    query getTrendingNichesByPdrMetrics($obfuscatedMarketplaceId: String!, $filter: TrendingNichePdrFilter!, $partnerAccountId: String) {
  trendingNichesByPdrMetrics(
    obfuscatedMarketplaceId: $obfuscatedMarketplaceId
    filter: $filter
    partnerAccountId: $partnerAccountId
  ) {
    nicheId
    nicheTitle
    obfuscatedMarketplaceId
    referenceAsinImageUrl
    positiveCustomerReviewInsights {
      topic
      percentOfMentions
    }
    negativeCustomerReviewInsights {
      topic
      percentOfMentions
    }
    pdrTopics {
      name
      negativeReviewInsights {
        percentOfMentions
      }
    }
  }
}
    `;

export function useGetTrendingNichesByPdrMetricsQuery(options: Omit<Urql.UseQueryArgs<GetTrendingNichesByPdrMetricsQueryVariables>, 'query'>) {
  return Urql.useQuery<GetTrendingNichesByPdrMetricsQuery, GetTrendingNichesByPdrMetricsQueryVariables>({ query: GetTrendingNichesByPdrMetricsDocument, ...options });
};
export const GetUserContextDocument = gql`
    query GetUserContext {
  userContext {
    partnerAccountId
    obfuscatedCustomerId
    monsSessionId
    monsSite
    antiCsrfToken
    marketplaceSelection
    merchantId
    requestId
  }
}
    `;

export function useGetUserContextQuery(options?: Omit<Urql.UseQueryArgs<GetUserContextQueryVariables>, 'query'>) {
  return Urql.useQuery<GetUserContextQuery, GetUserContextQueryVariables>({ query: GetUserContextDocument, ...options });
};
export const GetUserSavedItemsDocument = gql`
    query getUserSavedItems($input: UserSavedItemsInput!) {
  userSavedItems(input: $input) {
    items {
      ... on UserSavedNicheData {
        __typename
        nicheId
        nicheTitle
        savedDateISO8601
        top3Asins
        top3Keywords
      }
      ... on UserSavedAsinData {
        __typename
        asinId
        asinTitle
        savedDateISO8601
      }
    }
  }
}
    `;

export function useGetUserSavedItemsQuery(options: Omit<Urql.UseQueryArgs<GetUserSavedItemsQueryVariables>, 'query'>) {
  return Urql.useQuery<GetUserSavedItemsQuery, GetUserSavedItemsQueryVariables>({ query: GetUserSavedItemsDocument, ...options });
};
export const IsHealthyQueryDocument = gql`
    query IsHealthyQuery {
  isHealthy {
    healthy
  }
}
    `;

export function useIsHealthyQueryQuery(options?: Omit<Urql.UseQueryArgs<IsHealthyQueryQueryVariables>, 'query'>) {
  return Urql.useQuery<IsHealthyQueryQuery, IsHealthyQueryQueryVariables>({ query: IsHealthyQueryDocument, ...options });
};
export const NichesByAsinDocument = gql`
    query nichesByAsin($axAsinDataAddpInput: AxAsinDataAddpInput!) {
  asinNicheMetricsAddp(request: $axAsinDataAddpInput) {
    nicheId
    niche {
      nicheTitle
    }
  }
}
    `;

export function useNichesByAsinQuery(options: Omit<Urql.UseQueryArgs<NichesByAsinQueryVariables>, 'query'>) {
  return Urql.useQuery<NichesByAsinQuery, NichesByAsinQueryVariables>({ query: NichesByAsinDocument, ...options });
};
export const SaveUserItemsDocument = gql`
    mutation SaveUserItems($input: SaveUserItemsInput!) {
  saveUserItems(input: $input) {
    validationFailed
    validationErrorType
  }
}
    `;

export function useSaveUserItemsMutation() {
  return Urql.useMutation<SaveUserItemsMutation, SaveUserItemsMutationVariables>(SaveUserItemsDocument);
};
export const SearchNicheSearchTermsDocument = gql`
    query searchNicheSearchTerms($input: SearchNicheRequest) {
  searchNiches(request: $input) {
    hits {
      searchTerm
      obfuscatedMarketplaceId
      nicheHits {
        nicheId
        obfuscatedMarketplaceId
      }
    }
  }
}
    `;

export function useSearchNicheSearchTermsQuery(options?: Omit<Urql.UseQueryArgs<SearchNicheSearchTermsQueryVariables>, 'query'>) {
  return Urql.useQuery<SearchNicheSearchTermsQuery, SearchNicheSearchTermsQueryVariables>({ query: SearchNicheSearchTermsDocument, ...options });
};
export const SearchPurchaseIntentsDocument = gql`
    query searchPurchaseIntents($searchRequest: SearchPurchaseIntentsRequest!) {
  searchPurchaseIntents(request: $searchRequest) {
    purchaseIntents {
      id
      obfuscatedMarketplaceId
      title
      browseNodeIds
      tags
      metrics {
        annualizedEntitlementT30
        topKeywordsT30
        keywordCountT30
        annualizedEntitlement
        topKeywordsT7
        keywordCountT7
        clickCountT30
        impressionCountT30
        purchaseRateT30
        searchVolumeT30
        datasetDate
      }
    }
  }
}
    `;

export function useSearchPurchaseIntentsQuery(options: Omit<Urql.UseQueryArgs<SearchPurchaseIntentsQueryVariables>, 'query'>) {
  return Urql.useQuery<SearchPurchaseIntentsQuery, SearchPurchaseIntentsQueryVariables>({ query: SearchPurchaseIntentsDocument, ...options });
};