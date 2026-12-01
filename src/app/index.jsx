import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { useBookmarks } from '../components/bookmark.jsx';
import { useRecalls } from '../components/fetch.jsx';
import { sanitizeSearchInput } from '../components/sanitize.jsx'; // Import your sanitizer
import { styles } from '../components/styles.jsx';

export default function App() {
  const { recalls, loading, error } = useRecalls();
  const { toggleBookmark, isBookmarked } = useBookmarks();
  
  const [filteredRecalls, setFilteredRecalls] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setFilteredRecalls(recalls);
  }, [recalls]);

  // Handle search filtering with sanitization
  useEffect(() => {
    // Sanitize the input before processing the search query
    const cleanSearch = sanitizeSearchInput(search);

    if (!cleanSearch.trim()) {
      setFilteredRecalls(recalls);
      return;
    }

    const query = cleanSearch.toLowerCase();

    const filtered = recalls.filter((item) =>
      [
        item.prod_desc,
        item.reason_for_recall,
        item.recalling_firm,
      ]
        .join(' ')
        .toLowerCase()
        .includes(query)
    );

    setFilteredRecalls(filtered);
  }, [search, recalls]);

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator
          size="large"
          color="#4A6B56"
          accessibilityLabel="Loading product recalls"
        />
        <Text style={styles.loadingText}>
          Checking safety updates...
        </Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.center}>
        <View
          style={styles.errorCard}
          accessible={true}
          accessibilityRole="alert"
        >
          <Text style={styles.errorTitle}>
            Oops! Connection Issue
          </Text>
          <Text style={styles.errorText}>
            Failed to load data: {error}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FDF8F9"
      />

      <View style={styles.header}>
        <Text
          style={styles.headerTitle}
          accessibilityRole="header"
        >
          Re-Called?
        </Text>

        <Text style={styles.headerSubtitle}>
          Stay safe with the latest brand alerts
        </Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search brands, products, or recalls..."
          placeholderTextColor="#7A857E"
          value={search}
          onChangeText={setSearch} // Updates state as they type
        />
      </View>

      <FlatList
        data={filteredRecalls}
        contentContainerStyle={styles.listContent}
        keyExtractor={(item, index) =>
          item.id?.toString() ?? index.toString()
        }
        renderItem={({ item, index }) => {
          const recallId = item.id?.toString() ?? index.toString();
          const saved = isBookmarked(recallId);

          return (
            <View
              style={styles.card}
              accessible={true}
              accessibilityLabel={`Recall alert for ${
                item.recall_date || 'Unknown Date'
              }. ${item.prod_desc}`}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>
                    {item.recall_date || 'Unknown Date'}
                  </Text>
                </View>

                <TouchableOpacity
                  onPress={() => toggleBookmark(recallId)}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: saved }}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 6,
                    borderWidth: 2,
                    borderColor: '#4A6B56',
                    backgroundColor: saved ? '#4A6B56' : 'transparent',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  {saved && (
                    <Text style={{ color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 }}>
                      ✓
                    </Text>
                  )}
                </TouchableOpacity>
              </View>

              <Text style={styles.description}>
                {item.prod_desc}
              </Text>

              {item.reason_for_recall ? (
                <Text style={styles.reason}>
                  {item.reason_for_recall}
                </Text>
              ) : null}
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}