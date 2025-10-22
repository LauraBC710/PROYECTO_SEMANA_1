import React from 'react'
import { View, Text, StyleSheet } from 'react-native'

const Header: React.FC = () => {
  return (
    <View style={styles.header}>
      <Text style={styles.appTitle}>MI APP PERSONAL</Text>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#001935',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  appTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
  },
  subtitle: {
    color: '#cbd5e1',
    fontSize: 13,
  },
})