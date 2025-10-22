import React from 'react'
import { SafeAreaView, ScrollView, StatusBar, StyleSheet } from 'react-native'
import Header from './src/components/Header'
import ProfileCard from './src/components/ProfileCard'
import SkillsSection from './src/components/SkillsSection'
import ProjectsSection from './src/components/ProjectsSection'

const App = () => {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Header />
        <ProfileCard />
        <SkillsSection />
        <ProjectsSection />
      </ScrollView>
    </SafeAreaView>
  )
}

export default App

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0f172a' },
  container: { padding: 16, paddingBottom: 40 },
})
