// ...existing code...
import React from 'react'
import { View, Text, StyleSheet } from 'react-native'

const PROJECTS = [
  {
    id: '1',
    title: 'Proyecto 1 (SALSAMENTARIA CARDENAL)',
    desc: 'Proyecto desarrollafo en el técnico el cual fue para ventas en linea de una salsamentaria',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: '2',
    title: 'Proyecto 2 (MINDNOTE.EDU)',
    desc: 'Proyecto que estoy desarrollando actualemente el cual es un software de agendamiendo inteligente para la organización de tareas y recordatorios ',
    tags: ['React', 'Nodejs', 'SQL', 'TypeScript'],
  },
]

const ProjectsSection: React.FC = () => {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>Mis Proyectos</Text>
      {PROJECTS.map((p) => (
        <View key={p.id} style={styles.card}>
          <Text style={styles.projectTitle}>{p.title}</Text>
          <Text style={styles.projectDesc}>{p.desc}</Text>

          <View style={styles.tagsRow}>
            {p.tags.map((tag, i) => (
              <View style={styles.tag} key={`${p.id}-tag-${i}`}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>
      ))}
    </View>
  )
}

export default ProjectsSection

const styles = StyleSheet.create({
  section: {
    marginBottom: 24,
    backgroundColor: '#071029',
    borderRadius: 12,
    padding: 12,
  },
  title: { color: '#fff', fontSize: 16, fontWeight: '700', marginBottom: 8 },
  card: {
    backgroundColor: '#0b1220',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  projectTitle: { color: '#fff', fontWeight: '700' },
  projectDesc: { color: '#9aa4b2', marginTop: 6 },
  tagsRow: { flexDirection: 'row', marginTop: 10, flexWrap: 'wrap' },
  tag: {
    backgroundColor: '#102a43',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 6,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: { color: '#cbd5e1', fontSize: 12 },
})
// ...existing code...