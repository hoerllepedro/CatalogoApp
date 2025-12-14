import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const COLORS = {
  primary: '#2563EB', 
  background: '#F3F4F6', 
  white: '#FFFFFF',
  text: '#1F2937',
  error: '#EF4444', 
  grayText: '#6B7280',
  border: '#E5E7EB'
};

export const loginStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerBackground: {
    height: '35%',
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#BFDBFE', 
  },
  cardContainer: {
    marginTop: -50, 
    marginHorizontal: 20,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5, 
  },
  errorText: {
    color: COLORS.error,
    fontSize: 12,
    marginBottom: 10,
    textAlign: 'center', 
    fontWeight: 'bold' 
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 5,
    color: COLORS.text,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 5,
    backgroundColor: '#FAFAFA'
  },
  inputErrorBorder: {
    borderColor: COLORS.error,
  },
  requiredText: {
    color: COLORS.error,
    fontSize: 10,
    marginBottom: 15,
  },
  button: {
    backgroundColor: COLORS.primary,
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 16,
  }
});

export const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: 10,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    paddingVertical: 10,
    justifyContent: 'space-around',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    marginBottom: 10,
  },
  tabButton: {
    paddingVertical: 8,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: COLORS.primary,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.grayText,
  },
  activeTabText: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  listContent: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  productCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    margin: 6,
    borderRadius: 8,
    padding: 10,
    elevation: 2,
    maxWidth: (width / 2) - 20, 
  },
  productImage: {
    width: '100%',
    height: 100,
    marginBottom: 8,
  },
  productTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  productDesc: {
    fontSize: 10,
    color: COLORS.grayText,
    marginBottom: 6,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text, 
  },
  discountPrice: {
    fontSize: 10,
    textDecorationLine: 'line-through',
    color: COLORS.grayText,
    marginLeft: 5
  }
});

export const detailStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: 20,
  },
  image: {
    width: '100%',
    height: 300,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 10,
  },
  priceTag: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.error,
    marginBottom: 20,
  },
  description: {
    fontSize: 16,
    color: COLORS.grayText,
    lineHeight: 24,
  },
  logoutButton: {
    marginTop: 30,
    alignSelf: 'center',
    padding: 10
  },
  logoutText: {
    color: COLORS.error,
    fontWeight: 'bold'
  }
});