import React from 'react'
import { View, Text, StyleSheet, FlatList } from 'react-native'

const SKILLS = [
  'React',
  'TypeScript',
  'Node.js',
  'TailwindCSS',
  'GitHub',
  'UI/UX',
  'Database'
]

const SkillsSection: React.FC = () => {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>Mis Habilidades</Text>
      <FlatList
        data={SKILLS}
        keyExtractor={(item) => item}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.chip}>
            <Text style={styles.chipText}>{item}</Text>
          </View>
        )}
      />
    </View>
  )
}

export default SkillsSection

const styles = StyleSheet.create({
  section: {
    marginBottom: 16,
    backgroundColor: '#071029',
    borderRadius: 12,
    padding: 12,
  },
  title: { color: '#fff', fontSize: 16, fontWeight: '700', marginBottom: 8 },
  list: { paddingVertical: 4 },
  chip: {
    backgroundColor: '#0f172a',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  chipText: { color: '#cbd5e1' },
})