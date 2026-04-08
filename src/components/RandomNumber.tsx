import React, { useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';
import * as Print from 'expo-print';

type RandomNumberProps = {
  min: number;
  max: number;
};

export default function RandomNumber({ min, max }: RandomNumberProps) {
  const [numbers, setNumbers] = useState<number[]>([]);

  const generateRandom = () => {
    const random = Math.floor(Math.random() * (max - min + 1)) + min;
    setNumbers((prev) => [...prev, random]); // adiciona no fim da lista
  };

  const printNumbers = async () => {
    const html = `
      <html>
        <body>
          <h1>Números Gerados</h1>
          <p>${numbers.join(' - ')}</p>
        </body>
      </html>
    `;
    await Print.printAsync({ html });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gerador de Número Aleatório</Text>

      <Button title="Gerar número" onPress={generateRandom} />

      <View style={styles.numbersContainer}>
        {numbers.map((n, index) => (
          <Text key={index} style={styles.number}>
            {n}
          </Text>
        ))}
      </View>

      <View style={styles.printButton}>
        <Button title="Imprimir números" onPress={printNumbers} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    fontWeight: 'bold',
  },
  numbersContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: 20,
    justifyContent: 'center',
  },
  number: {
    fontSize: 18,
    marginHorizontal: 8,
    fontWeight: 'bold',
  },
  printButton: {
    marginTop: 20,
    width: '60%',
  },
});
