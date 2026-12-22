
import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>MI AGENDA</Text>

        <Text style={styles.nombre}>
          Nombre: Cristopher Carchipulla
        </Text>

        <View style={styles.boton}>
          <Button
            title="Clases"
            color="blue"
            onPress={() => Alert.alert('Clases', 'Aquí están tus clases')}
          />
        </View>

        <View style={styles.boton}>
          <Button
            title="Actividades"
            color="green"
            onPress={() => Alert.alert('Actividades', 'Aquí están tus actividades')}
          />
        </View>

        <View style={styles.boton}>
          <Button
            title="Recordatorios"
            color="purple"
            onPress={() => Alert.alert('Recordatorios', 'Aquí están tus recordatorios')}
          />
        </View>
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

  tarjeta: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    padding: 20,
    borderRadius: 10,
  },

  titulo: {
    fontSize: 25,
    fontWeight: 'bold',
    color: 'blue',
    textAlign: 'center',
    marginBottom: 15,
  },

  nombre: {
    fontSize: 16,
    color: 'black',
    textAlign: 'center',
    marginBottom: 20,
  },

  boton: {
    marginBottom: 10,
  },
});
