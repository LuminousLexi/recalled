import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

const STORAGE_KEY = '@recalled_bookmarks';

export function useBookmarks() {
  const [bookmarkedIds, setBookmarkedIds] = useState([]);

  // Load bookmarks when the app starts
  useEffect(() => {
    loadBookmarks();
  }, []);

  const loadBookmarks = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        setBookmarkedIds(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load bookmarks', e);
    }
  };

  // Toggle bookmark state (add if missing, remove if present)
  const toggleBookmark = async (id) => {
    try {
      let updated;
      if (bookmarkedIds.includes(id)) {
        updated = bookmarkedIds.filter((item) => item !== id);
      } else {
        updated = [...bookmarkedIds, id];
      }
      setBookmarkedIds(updated);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save bookmark', e);
    }
  };

  const isBookmarked = (id) => bookmarkedIds.includes(id);

  return { bookmarkedIds, toggleBookmark, isBookmarked };
}