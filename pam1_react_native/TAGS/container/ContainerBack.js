import { Text, View } from 'react-native';
import { styles} from '/TAGS/textos/styles'; 

export default function Textos() {
  return (
    <View style={styles.container}>
        <View style={styles.tarefas2}>
      
              <View style={styles.tarefas1}>
                  <Text style={styles.text1}>Formações:</Text> 
                  <Text style={styles.text1}>Tecnico em Limpeza de Navios</Text>
                  <Text style={styles.text1}>Superior em Limpeza de Bote</Text>
                  <Text style={styles.text1}>Mestrado em Limpeza de Canoa</Text>
                  <Text style={styles.text1}>Cursando Limpeza de Caiaque</Text>
              </View>
                  
              <View   style={styles.tarefas1}>
                 <Text style={styles.text1}>Experiencias:</Text>
                 <Text style={styles.text1}>Trabalho de Longa Data no Cruzeiro do Neymar</Text>
                 <Text style={styles.text1}>Trabalho Anual no Cruzeiro do Roberto Carlos</Text>
                 <Text style={styles.text1}>Trabalho Realizado no Titanic</Text>
                 <Text style={styles.text1}>Fundei a o CNPJ Piratas do Caribe</Text>
                </View>
            </View>
    </View>
      
  );
}
