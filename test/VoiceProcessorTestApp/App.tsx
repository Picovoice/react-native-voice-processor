import React, {useState} from 'react';
import {
  Button,
  ScrollView,
  StatusBar,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
  initialWindowMetrics,
} from 'react-native-safe-area-context';

import {runVoiceProcessorTests, Result} from './Tests';

const Colors = {
  white: '#FFFFFF',
  black: '#000000',
  light: '#F3F3F3',
  dark: '#444444',
  lighter: '#F9F9F9',
  darker: '#222222',
};

function printResults(results: Result[]) {
  return results.map(result => {
    return (
      <View
        key={result.testName}
        style={{
          backgroundColor: result.success ? 'green' : 'red',
          marginBottom: 5,
          padding: 5,
        }}>
        <Text>{result.testName}</Text>
        <Text testID="testResult">{`${result.success}`}</Text>
        {result.errorString ? <Text>{`${result.errorString}`}</Text> : <></>}
      </View>
    );
  });
}

function App(): JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  const backgroundStyle = {
    backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
  };

  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<Result[]>([]);

  const runTests = async () => {
    setRunning(true);
    const newResults = await runVoiceProcessorTests();
    setResults(newResults);
    setRunning(false);
  };

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <SafeAreaView style={backgroundStyle}>
        <StatusBar
          barStyle={isDarkMode ? 'light-content' : 'dark-content'}
          backgroundColor={backgroundStyle.backgroundColor}
        />
        <ScrollView
          contentInsetAdjustmentBehavior="automatic"
          style={backgroundStyle}>
          <View
            style={{
              backgroundColor: isDarkMode ? Colors.black : Colors.white,
            }}>
            <Button title="Run Tests" testID="runTests" onPress={runTests} />
            {printResults(results)}
            {running ? (
              <Text testID="testStatus">Tests running, please wait...</Text>
            ) : (
              ''
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
