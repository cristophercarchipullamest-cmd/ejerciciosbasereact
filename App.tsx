
import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>UNIDAD EDUCATIVA TÉCNICO SALESIANO</Text>
      <Text>¡Bienvenidos a nuestra institución!</Text>

      <Button
        title="Oferta académica"
        onPress={() => Alert.alert('Oferta académica', 'Conoce nuestras especialidades')}
      />

      <Button
        title="Horarios"
        onPress={() => Alert.alert('Horarios', 'Consulta tus horarios de clases')}
      />

      <Button
        title="Contacto"
        onPress={() => Alert.alert('Contacto', 'Comunícate con nuestra institución')}
      />
    </View>
  );
}
