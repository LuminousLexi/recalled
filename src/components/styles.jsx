import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FDF8F9',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FDF8F9',
    padding: 24,
  },

  loadingText: {
    marginTop: 12,
    fontSize: 16,
    fontWeight: '600',
    color: '#1B2B22',
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 14,
    backgroundColor: '#FADCE4',
    borderBottomWidth: 2,
    borderBottomColor: '#E5B8C4',
  },

  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1B2B22',
    letterSpacing: -0.3,
  },

  headerSubtitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#374A3E',
    marginTop: 2,
  },

  searchContainer: {
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 8,
  },

  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#88A490',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1B2B22',
  },

  listContent: {
    padding: 18,
    paddingBottom: 40,
  },

  card: {
    backgroundColor: '#EBF1EC',
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1.5,
    borderColor: '#88A490',
    shadowColor: '#1B2B22',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },

  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FADCE4',
    borderColor: '#D99BAE',
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    marginBottom: 10,
  },

  badgeText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1B2B22',
  },

  description: {
    fontSize: 16,
    lineHeight: 23,
    color: '#1B2B22',
  },

  reason: {
    marginTop: 8,
    color: '#374A3E',
    lineHeight: 20,
    fontSize: 14,
  },

  errorCard: {
    backgroundColor: '#FADCE4',
    borderWidth: 2,
    borderColor: '#B84A62',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },

  errorTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1B2B22',
    marginBottom: 6,
  },

  errorText: {
    fontSize: 15,
    color: '#1B2B22',
    textAlign: 'center',
  }
})