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

        <View style={styles.tarefas2}>
            <View style={styles.tarefas3}>
                <Text style={styles.text2}>Informações Pessoais:</Text> 
                <Text style={styles.text2}>Telefone:+55 (79)9 6969-2159</Text>
                <Text style={styles.text2}>G-mail: Pedro.aguiar181@hotmail.com</Text>
                <Text style={styles.text2}>Gênero: Prefiro não informar</Text>
                <Text style={styles.text2}>Endereço: R. Telha, 46 - João Alves, Nossa Sra. do Socorro - SE, 49160-000</Text>
            </View>
                
            <View   style={styles.tarefas3}>
               <Text style={styles.text2}>Complementos:</Text>
               <Text style={styles.text2}>Pacote Office: Master</Text>
               <Text style={styles.text2}>Canva: Expert</Text>
               <Text style={styles.text2}>Facebook: 40k de Seguidor (Pro)</Text>
               <Text style={styles.text2}>Linguagem de programção: React Native, Java, HTML e CSS </Text>
              </View>
        </View>
    </View>
      
  );
}
