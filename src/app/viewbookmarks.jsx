import {
    ActivityIndicator,
    FlatList,
    SafeAreaView,
    StatusBar,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useBookmarks } from '../components/bookmark.jsx'; // Match your bookmark file path
import { useRecalls } from '../components/fetch.jsx';
import { styles } from '../components/styles.jsx';

export default function BookmarksScreen() {
  const { recalls, loading } = useRecalls();
  const { bookmarkedIds, toggleBookmark, isBookmarked } = useBookmarks();

  // Filter the full recalls list to only keep items whose ID is in bookmarkedIds
  const savedRecalls = recalls.filter((item, index) => {
    const recallId = item.id?.toString() ?? index.toString();
    return bookmarkedIds.includes(recallId);
  });

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#4A6B56" />
        <Text style={styles.loadingText}>Loading saved alerts...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FDF8F9" />

      <View style={styles.header}>
        <Text style={styles.headerTitle} accessibilityRole="header">
          Saved Alerts
        </Text>
        <Text style={styles.headerSubtitle}>
          Your bookmarked product recalls
        </Text>
      </View>

      {savedRecalls.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.loadingText}>
            No bookmarked recalls yet.
          </Text>
        </View>
      ) : (
        <FlatList
          data={savedRecalls}
          contentContainerStyle={styles.listContent}
          keyExtractor={(item, index) =>
            item.id?.toString() ?? index.toString()
          }
          renderItem={({ item, index }) => {
            const recallId = item.id?.toString() ?? index.toString();
            const saved = isBookmarked(recallId);

            return (
              <View style={styles.card}>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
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
                      <Text
                        style={{
                          color: '#FFFFFF',
                          fontWeight: 'bold',
                          fontSize: 14,
                        }}
                      >
                        ✓
                      </Text>
                    )}
                  </TouchableOpacity>
                </View>

                <Text style={styles.description}>{item.prod_desc}</Text>

                {item.reason_for_recall ? (
                  <Text style={styles.reason}>{item.reason_for_recall}</Text>
                ) : null}
              </View>
            );
          }}
        />
      )}
    </SafeAreaView>
  );
}