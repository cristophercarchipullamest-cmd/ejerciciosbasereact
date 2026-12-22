
import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>EDUAPP</Text>
      <Text style={styles.subtitulo}>Menú principal</Text>

      <View style={styles.boton}>
        <Button
          title="Mis cursos"
          color="blue"
          onPress={() => Alert.alert('Cursos', 'Aquí estarán tus cursos')}
        />
      </View>

      <View style={styles.boton}>
        <Button
          title="Tareas"
          color="blue"
          onPress={() => Alert.alert('Tareas', 'Aquí estarán tus tareas')}
        />
      </View>

      <View style={styles.boton}>
        <Button
          title="Perfil"
          color="blue"
          onPress={() => Alert.alert('Perfil', 'Aquí estará tu perfil')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#E0E7FF',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: 'blue',
    marginBottom: 10,
  },

  subtitulo: {
    fontSize: 20,
    color: 'black',
    marginBottom: 30,
  },

  boton: {
    width: '80%',
    marginBottom: 15,
  },
});
