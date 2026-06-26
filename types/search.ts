export type SearchEntityType =
  | "appointment"
  | "doctor"
  | "report"
  | "record"
  | "prescription"
  | "treatment"
  | "message"
  | "family"
  | "medication"
  | "billing"
  | "insurance"
  | "goal"
  | "wellness";

export interface SearchResult<T = Record<string, unknown>> {
  id: string;
  type: SearchEntityType;
  title: string;
  subtitle: string;
  description?: string;
  url: string;
  icon: string;
  metadata?: T;
  score?: number;
  timestamp?: string;
}

export interface SearchSection {
  id: string;
  label: string;
  results: SearchResult[];
}

export interface SearchState {
  query: string;
  isOpen: boolean;
  activeIndex: number;
  results: SearchSection[];
  recentSearches: string[];
  isSearching: boolean;
}

export interface SearchConfig {
  maxResults?: number;
  minQueryLength?: number;
  debounceMs?: number;
  maxRecentSearches?: number;
  placeholder?: string;
  entityTypes?: SearchEntityType[];
}

export interface SearchAdapter {
  label: string;
  icon: string;
  search: (query: string) => Promise<SearchResult[]>;
}
