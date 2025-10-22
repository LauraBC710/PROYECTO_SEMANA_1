
import React from 'react'
import { View, Text, StyleSheet, Image } from 'react-native'

const avatarLocal = require('../../assets/FOTO.jpg') 

const ProfileCard: React.FC = () => {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.avatar}>
          <Image source={avatarLocal} style={styles.avatarImage} />
        </View>

        <View style={styles.info}>
          <Text style={styles.name}>Laura Buritica</Text>
          <Text style={styles.role}>Desarrolladora Junior</Text>
        </View>
      </View>

      <View style={styles.contact}>
        <Text style={styles.contactText}>lauraunisena25@gmail.com • 312 334 9822</Text>
      </View>
    </View>
  )
}

export default ProfileCard

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#0b1220',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    overflow: 'hidden', // importante para que la imagen respete el borderRadius
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarImage: {
    width: 72,
    height: 72,
    borderRadius: 36,
  },
  avatarText: { color: '#fff', fontWeight: '700', fontSize: 20 },
  info: { flex: 1 },
  name: { color: '#fff', fontSize: 18, fontWeight: '700' },
  role: { color: '#94a3b8', marginTop: 4 },
  contact: { marginTop: 12 },
  contactText: { color: '#94a3b8', fontSize: 13 },
})
// ...existing code...