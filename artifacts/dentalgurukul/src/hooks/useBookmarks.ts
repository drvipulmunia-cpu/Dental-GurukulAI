import { useState, useEffect, useCallback } from 'react';

export interface BookmarkedQuestion {
  id: string;
  question: string;
  answer: string;
  topicTitle: string;
  topicSlug: string;
  subjectSlug: string;
  subjectTitle: string;
  bookmarkedAt: string;
}

const LS_KEY = 'dg_bookmarks';

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<BookmarkedQuestion[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(LS_KEY);
      if (stored) setBookmarks(JSON.parse(stored));
    } catch {
      // ignore
    }
  }, []);

  const save = (updated: BookmarkedQuestion[]) => {
    setBookmarks(updated);
    localStorage.setItem(LS_KEY, JSON.stringify(updated));
  };

  const isBookmarked = useCallback(
    (question: string, topicSlug: string) =>
      bookmarks.some(b => b.question === question && b.topicSlug === topicSlug),
    [bookmarks],
  );

  const toggleBookmark = useCallback(
    (item: Omit<BookmarkedQuestion, 'id' | 'bookmarkedAt'>) => {
      const existing = bookmarks.findIndex(
        b => b.question === item.question && b.topicSlug === item.topicSlug,
      );
      if (existing >= 0) {
        save(bookmarks.filter((_, i) => i !== existing));
      } else {
        const newEntry: BookmarkedQuestion = {
          ...item,
          id: `bm_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          bookmarkedAt: new Date().toISOString(),
        };
        save([newEntry, ...bookmarks]);
      }
    },
    [bookmarks],
  );

  const removeBookmark = useCallback(
    (id: string) => save(bookmarks.filter(b => b.id !== id)),
    [bookmarks],
  );

  return { bookmarks, isBookmarked, toggleBookmark, removeBookmark, bookmarkCount: bookmarks.length };
}
