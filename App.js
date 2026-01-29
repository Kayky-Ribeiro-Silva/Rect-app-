import React from "react";
import {View, Text, StyleSheet} from "react-native";

export default function App(){
  return(
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titulo}>Meu app top.</Text>
        <Text style={styles.subtitulo}>Programação React Native</Text>
        <View style={styles.button}>
          <Text style={styles.textbutton}>Entre em contato</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'

  },

  card:{
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    width: '80%',
    alignItems: 'center',
    shadowColor: "#000",
  },
  titulo:{
    fontSize: 22,
    fontWeight: "bold",
    color: '#333',
    marginBottom: 10,
  },
  subtitulo:{
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  button:{
    backgroundColor:'#0074ff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  textbutton:{
    color: '#fff',
    fontWeight: '600',
  }

})
