import { StyleSheet } from 'react-native';

export default function createStyles(theme) {
  return StyleSheet.create({
  
    container: {
      flex: 1,
      padding: 16,
      backgroundColor: theme.background,
    },

    title: {
      fontSize: 18,
      fontWeight: 'bold',
      color: theme.text,
      marginBottom: 12,
    },

    card: {
      padding: 12,
      marginVertical: 8,
      borderRadius: 8,
      backgroundColor: theme.card,
    },

    summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    },

    summaryCard: {
      flex: 1,
      backgroundColor: theme.card,
      padding: 16,
      borderRadius: 14,
      alignItems: 'center',
      marginHorizontal: 6,

      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 4,
      elevation: 4,
    },

    summaryIcon: {
      fontSize: 22,
      marginBottom: 4,
      fontWeight: 'bold',
      color: theme.text
    },

    summaryValue: {
      fontSize: 22,
      fontWeight: 'bold',
      color: theme.text,
    },

    summaryLabel: {
      fontSize: 13,
      color: theme.summaryLabel,
    },

    exerciseCard: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: theme.card,
      padding: 14,
      borderRadius: 12,
      marginBottom: 12,

      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.12,
      shadowRadius: 3,
      elevation: 3,
    },

    exerciseInfo: {
      flex: 1,
    },

    exerciseTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: theme.text,
    },

    exerciseSub: {
      fontSize: 13,
      color: theme.summaryLabel,
      marginTop: 2,
    },

    deleteIcon: {
      fontSize: 18,
      opacity: 0.6,
    },

    fab: {
      position: 'absolute',
      right: 20,
      bottom: 20,
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: theme.primary,
      alignItems: 'center',
      justifyContent: 'center',

      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 4,
      elevation: 6,
    },

    fabIcon: {
      color: '#fff',
      fontSize: 32,
      lineHeight: 36,
      fontWeight: 'bold',
    },

    themeToggle: {
      fontSize: 22,
    },

    subtitle: {
      fontSize: 16,
      color: theme.subtitle,
      marginBottom: 8,
    },

    primaryButton: {
      backgroundColor: theme.primary,
      paddingVertical: 12,
    },
    primaryButtonText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: 'bold',
      textAlign: 'center',
    },

    index: {
      fontSize: 16,
      fontWeight: 'bold',
      marginRight: 8,
      color: theme.text,
    },

    input: {
      backgroundColor: theme.card,
      color: theme.text,
      padding: 15,
      borderRadius: 10,
      marginBottom: 15,
      borderWidth: 1,
      borderColor: theme.summaryLabel,
    },

    emptyText: {
        color: theme.text,
        textAlign: 'center',
        marginTop: 50,
        fontSize: 16,
    },

    clearButtonText: {
      color: theme.text,
      fontSize: 16,
      textAlign: 'center',
      marginBottom: 12,
    },

    clearButton: {
      padding: 10,
      borderRadius: 10,
      borderWidth: 2,
      borderColor: theme.summaryLabel,
      marginBottom: 15,
    },

    chip: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 20,
      backgroundColor: theme.card,
      marginRight: 8,
      borderWidth: 1,
      borderColor: theme.summaryLabel,
    },
    chipText: {
      color: theme.text,
      fontWeight: 'bold',
    },   
  });
};
