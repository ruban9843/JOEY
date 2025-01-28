import React, { useState, useEffect } from 'react';
import { View, Text, Button, ActivityIndicator, StyleSheet, Platform } from 'react-native';
import { Player } from '@react-native-community/audio-toolkit';
import RNFS from 'react-native-fs';

const AudioPlayer = () => {
  const [audioPath, setAudioPath] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [player, setPlayer] = useState(null);

  const fetchAudio = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await ApiService.getLatestAudio();

      const filename = 'audiofile.mp3';
      const path = `${RNFS.DocumentDirectoryPath}/${filename}`;
      
      await RNFS.writeFile(path, response.data, 'base64');
      
      const uri = Platform.OS === 'android' ? `file://${path}` : path;
      setAudioPath(uri);
      preparePlayer(uri);
    } catch (err) {
      setError('Failed to load audio');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const preparePlayer = (uri) => {
    const newPlayer = new Player(uri, { autoDestroy: false });

    newPlayer.on('ended', () => setIsPlaying(false));
    newPlayer.on('error', (e) => {
      console.error('Player error:', e);
      setError('Playback error');
    });

    setPlayer(newPlayer);
  };

  const handlePlayPause = async () => {
    if (!audioPath) {
      await fetchAudio();
      return;
    }

    if (player.isPlaying) {
      player.pause();
      setIsPlaying(false);
    } else {
      player.play((err) => {
        if (err) {
          console.error('Play error:', err);
          setError('Playback failed');
        }
      });
      setIsPlaying(true);
    }
  };

  const handleStop = () => {
    if (player) {
      player.stop();
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    return () => {
      if (player) {
        player.destroy();
      }
    };
  }, [player]);

  return (
    <View style={styles.container}>
      {isLoading ? (
        <ActivityIndicator size="large" color="#3498db" />
      ) : error ? (
        <Text style={styles.error}>{error}</Text>
      ) : (
        <View style={styles.controls}>
          <Button
            title={isPlaying ? 'Pause' : 'Play'}
            onPress={handlePlayPause}
            color="#2ecc71"
          />
          <Button
            title="Stop"
            onPress={handleStop}
            color="#e74c3c"
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f6fa',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '60%',
    marginTop: 20,
  },
  error: {
    color: '#e74c3c',
    fontSize: 16,
    marginTop: 20,
    textAlign: 'center',
  },
  statusText: {
    fontSize: 18,
    color: '#2c3e50',
    marginTop: 20,
  },
});

export default AudioPlayer;