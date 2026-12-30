import { useEffect, useState } from 'react';

export type BookmarkTopic =
  | 'verbs'
  | 'changing'
  | 'gap_filling'
  | 'substitution'
  | 'tag_questions'
  | 'suffixes'
  | 'prepositions'
  | 'connectors'
  | 'punctuation'
  | 'other';

export interface BookmarkItem {
  id: string; // Unique ID (e.g., "rule:RF-01", "sentence:rfv_rR1_13")
  type: 'rule' | 'sentence';
  topic: BookmarkTopic;
  topicTitle: string; // e.g., "Right Form of Verbs", "Changing Sentences"
  code: string; // e.g., "RF-01", "S-01"
  ruleCode?: string;
  title: string; // Rule title or brief label
  ruleTitle?: string;
  formula?: string;
  summaryBn?: string;
  questionText?: string;
  answerText?: string;
  shortAnswer?: string;
  explanationBn?: string;
  ref?: string;
  dateAdded?: number;
}

const STORAGE_KEY = 'ssc_grammar_favorites_v1';
const EVENT_NAME = 'ssc_bookmarks_updated';

export function getBookmarks(): BookmarkItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error('Failed to parse bookmarks:', err);
    return [];
  }
}

export function saveBookmark(item: BookmarkItem): void {
  if (typeof window === 'undefined') return;
  try {
    const list = getBookmarks();
    const itemToSave: BookmarkItem = {
      ...item,
      code: item.code || item.ruleCode || '',
      title: item.title || item.ruleCode || '',
      dateAdded: item.dateAdded || Date.now(),
    };
    const existingIdx = list.findIndex((b) => b.id === item.id);
    if (existingIdx >= 0) {
      list[existingIdx] = itemToSave; // Update existing
    } else {
      list.unshift(itemToSave); // Add to top
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent(EVENT_NAME));
  } catch (err) {
    console.error('Failed to save bookmark:', err);
  }
}

export function removeBookmark(id: string): void {
  if (typeof window === 'undefined') return;
  try {
    const list = getBookmarks().filter((b) => b.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent(EVENT_NAME));
  } catch (err) {
    console.error('Failed to remove bookmark:', err);
  }
}

export function isBookmarked(id: string): boolean {
  return getBookmarks().some((b) => b.id === id);
}

export function toggleBookmark(item: BookmarkItem): boolean {
  if (isBookmarked(item.id)) {
    removeBookmark(item.id);
    return false;
  } else {
    saveBookmark(item);
    return true;
  }
}

export function clearBookmarks(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new CustomEvent(EVENT_NAME));
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(getBookmarks);

  useEffect(() => {
    const handleUpdate = () => {
      setBookmarks(getBookmarks());
    };
    window.addEventListener(EVENT_NAME, handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener(EVENT_NAME, handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  return {
    bookmarks,
    count: bookmarks.length,
    isBookmarked: (id: string) => bookmarks.some((b) => b.id === id),
    saveBookmark,
    removeBookmark,
    toggleBookmark,
    clearBookmarks,
  };
}
