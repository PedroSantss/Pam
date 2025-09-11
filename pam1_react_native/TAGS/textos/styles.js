import { StyleSheet } from 'react-native';

export let styles = StyleSheet.create({
    tarefas1:{
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    width: 'auto',
    gap: '20px', 
    marginTop: '10px',
    border: 'solid black 1px',
    padding: '10px',
    paddingLeft: '30px',
    paddingRight: '30px',
    borderRadius: '10px',
    backgroundColor: 'grey'
  },
     tarefas2:{
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'baseline',
    width: 'auto',
    gap: '20px', 
    marginTop: '10px',
    border: 'solid black 1px',
    padding: '10px',
    paddingLeft: '30px',
    paddingRight: '30px',
    borderRadius: '10px'
  },
   tarefas3:{
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    width: 'auto',
    gap: '20px', 
    marginTop: '10px',
    border: 'solid black 1px',
    padding: '10px',
    paddingLeft: '30px',
    paddingRight: '30px',
    borderRadius: '10px',
    backgroundColor: 'grey'
  },
  text1:{
     width: '100%',
     fontSize: '35px',
     textAlign: 'justify',
     color: 'white',
  },
  text2:{
     width: '100%',
     fontSize: '23px',
     textAlign: 'justify',
     color: 'white',
     flexWrap: 'wrap'
  },
  text:{
     width: '50%',
     fontSize: '10px',
     textAlign: 'justify',
     color: 'white'
  },
});