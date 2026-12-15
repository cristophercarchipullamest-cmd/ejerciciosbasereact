
import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>MI AGENDA</Text>
      <Text>Nombre: Cristopher Carchipulla</Text>

      <Button
        title="Clases"
        onPress={() => Alert.alert('Clases', 'Aquí están tus clases')}
      />

      <Button
        title="Actividades"
        onPress={() => Alert.alert('Actividades', 'Aquí están tus actividades')}
      />

      <Button
        title="Recordatorios"
        onPress={() => Alert.alert('Recordatorios', 'Aquí están tus recordatorios')}
      />
    </View>
  );
}
