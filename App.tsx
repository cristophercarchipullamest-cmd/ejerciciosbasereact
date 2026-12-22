
import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>
        UNIDAD EDUCATIVA TÉCNICO SALESIANO
      </Text>

      <Text style={styles.subtitulo}>
        ¡Bienvenidos a nuestra institución!
      </Text>

      <View style={styles.boton}>
        <Button
          title="Oferta académica"
          color="blue"
          onPress={() => Alert.alert('Oferta académica', 'Conoce nuestras especialidades')}
        />
      </View>

      <View style={styles.boton}>
        <Button
          title="Horarios"
          color="blue"
          onPress={() => Alert.alert('Horarios', 'Consulta tus horarios de clases')}
        />
      </View>

      <View style={styles.boton}>
        <Button
          title="Contacto"
          color="blue"
          onPress={() => Alert.alert('Contacto', 'Comunícate con nuestra institución')}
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
    fontSize: 24,
    fontWeight: 'bold',
    color: 'blue',
    textAlign: 'center',
    marginBottom: 20,
  },

  subtitulo: {
    fontSize: 18,
    color: 'black',
    textAlign: 'center',
    marginBottom: 30,
  },

  boton: {
    width: '85%',
    marginBottom: 15,
  },
});
