// import React, { useState, useEffect } from 'react';
// import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity, Alert } from 'react-native';
// import { Audio } from 'expo-av';
// import { Ionicons } from '@expo/vector-icons';
// import Slider from '@react-native-community/slider';
// import * as DocumentPicker from 'expo-document-picker';
// import ApiService from './ApiService';
// import { ProgressBar, Button } from 'react-native-paper';
// import AppData from './AppData';
// import axios from 'axios';

// const AudioPlayer = () => {
//   const [sound, setSound] = useState(null);
//   const [audioUrl, setAudioUrl] = useState(null);
//   const [audioFileName, setAudioFileName] = useState('');
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [position, setPosition] = useState(0);
//   const [duration, setDuration] = useState(0);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [uploading, setUploading] = useState(false);
//   const [uploadProgress, setUploadProgress] = useState(0);
//   const [role, setRole] = useState(null);

//   useEffect(() => {
//     const initializePlayer = async () => {
//       try {
//         const userRole = await AppData.getRole();
//         setRole(userRole);
//         await fetchLatestAudio();
//       } catch (err) {
//         handleError('Initialization failed', err);
//       }
//     };
    
//     initializePlayer();

//     return () => {
//       if (sound) {
//         sound.unloadAsync();
//       }
//     };
//   }, []);

//   const fetchLatestAudio = async () => {
//     try {
//       setIsLoading(true);
//       setError('');
      
//       const response = await axios.get("https://curious-endlessly-shrew.ngrok-free.app/api/upload-audio/audio/latest")
//       const responseData = response.data;

//       // Handle different backend response structures
//       const audioData = responseData.result || responseData.data || responseData;
      
//       if (!audioData) {
//         throw new Error('Invalid audio data structure');
//       }

//       const rawUrl = audioData.fileUrl;
//       if (!rawUrl) throw new Error('No audio URL found');
//       console.log("rawUrl",rawUrl);

//       // Ensure absolute URL for production
//       // const absoluteUrl = rawUrl.startsWith('http') 
//       //   ? rawUrl 
//       //   : `${ApiService.getBaseUrl()}${rawUrl}`;
//       //   console.log("absoluteUrl",absoluteUrl);

//       setAudioUrl(rawUrl);
//       setAudioFileName(audioData.filename || 'Recording.mp3');
//       await prepareAudio(rawUrl);

//     } catch (err) {
//       handleError('Failed to load audio', err);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const prepareAudio = async (url) => {
//     try {
//       await Audio.setAudioModeAsync({
//         allowsRecordingIOS: false,
//         playsInSilentModeIOS: true,
//         staysActiveInBackground: true,
//       });

//       const { sound: audioSound } = await Audio.Sound.createAsync(
//         { uri: url },
//         { shouldPlay: false },
//         handlePlaybackStatusUpdate
//       );

//       setSound(audioSound);
//     } catch (err) {
//       handleError('Audio preparation failed', err);
//     }
//   };

//   const handlePlaybackStatusUpdate = (status) => {
//     if (status.isLoaded) {
//       setPosition(status.positionMillis);
//       setDuration(status.durationMillis || 0);
      
//       if (status.didJustFinish) {
//         setIsPlaying(false);
//       }
//     }
//   };

//   const handlePlayPause = async () => {
//     if (!sound) return;

//     try {
//       if (isPlaying) {
//         await sound.pauseAsync();
//       } else {
//         await sound.playAsync();
//       }
//       setIsPlaying(!isPlaying);
//     } catch (err) {
//       handleError('Playback error', err);
//     }
//   };

//   const handleSelectAudioFile = async () => {
//     try {
//       const result = await DocumentPicker.getDocumentAsync({
//         type: 'audio/*',
//         copyToCacheDirectory: false,
//       });

//       if (result.type === 'success') {
//         await postAudioFile(result);
//       }
//     } catch (error) {
//       handleError('File selection failed', error);
//     }
//   };

//   const postAudioFile = async (audioFile) => {
//     try {
//       setUploading(true);
//       setUploadProgress(0);

//       const formData = new FormData();
//       formData.append('audio', {
//         uri: audioFile.uri,
//         type: audioFile.mimeType || 'audio/mpeg',
//         name: audioFile.name || `recording-${Date.now()}.mp3`
//       });

//       await ApiService.postUploadAudio(formData, {
//         onUploadProgress: (progressEvent) => {
//           const progress = progressEvent.loaded / progressEvent.total;
//           setUploadProgress(progress);
//         },
//       });

//       Alert.alert('Success', 'Audio uploaded successfully!');
//       await fetchLatestAudio();
//     } catch (error) {
//       handleError('Upload failed', error);
//     } finally {
//       setUploading(false);
//       setUploadProgress(0);
//     }
//   };

//   const handleError = (message, error) => {
//     console.error(`${message}:`, error.response?.data || error.message);
//     setError(`${message}: ${error.message}`);
//     Alert.alert('Error', message);
//   };

//   const formatTime = (millis) => {
//     const minutes = Math.floor(millis / 60000);
//     const seconds = ((millis % 60000) / 1000).toFixed(0);
//     return `${minutes}:${seconds.padStart(2, '0')}`;
//   };

//   const handleSeek = async (value) => {
//     if (sound) {
//       try {
//         await sound.setPositionAsync(value);
//       } catch (err) {
//         handleError('Seek failed', err);
//       }
//     }
//   };

//   if (isLoading) {
//     return (
//       <View style={styles.container}>
//         <ActivityIndicator size="large" color="#1B97BB" />
//         <Text style={styles.loadingText}>Loading audio...</Text>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       {uploading && (
//         <View style={styles.uploadProgressContainer}>
//           <Text style={styles.uploadProgressText}>
//             Uploading... {Math.round(uploadProgress * 100)}%
//           </Text>
//           <ProgressBar 
//             progress={uploadProgress} 
//             color="#1B97BB" 
//             style={styles.uploadProgressBar} 
//           />
//         </View>
//       )}

//       <View style={styles.header}>
//         <Text style={styles.title}>{audioFileName}</Text>
//         {role === 'admin' && (
//           <TouchableOpacity onPress={handleSelectAudioFile}>
//             <Ionicons name="cloud-upload" size={28} color="#FFF" />
//           </TouchableOpacity>
//         )}
//       </View>

//       {error ? (
//         <View style={styles.errorContainer}>
//           <Text style={styles.errorText}>{error}</Text>
//           <Button 
//             mode="contained" 
//             onPress={fetchLatestAudio}
//             style={styles.retryButton}
//             labelStyle={styles.retryButtonText}
//           >
//             Retry
//           </Button>
//         </View>
//       ) : (
//         <View style={styles.playerContainer}>
//           <TouchableOpacity 
//             onPress={handlePlayPause}
//             style={styles.playButton}
//           >
//             <Ionicons
//               name={isPlaying ? 'pause' : 'play'}
//               size={36}
//               color="#1B97BB"
//             />
//           </TouchableOpacity>

//           <Slider
//             style={styles.progressBar}
//             minimumValue={0}
//             maximumValue={duration}
//             value={position}
//             onSlidingComplete={handleSeek}
//             minimumTrackTintColor="#1B97BB"
//             maximumTrackTintColor="#FFFFFF80"
//             thumbTintColor="#1B97BB"
//           />

//           <View style={styles.timeContainer}>
//             <Text style={styles.timeText}>{formatTime(position)}</Text>
//             <Text style={styles.timeText}>{formatTime(duration)}</Text>
//           </View>
//         </View>
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: '#2C3E50',
//     borderRadius: 15,
//     padding: 20,
//     margin: 10,
//     elevation: 3,
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 15,
//   },
//   title: {
//     color: '#FFF',
//     fontSize: 16,
//     fontWeight: '600',
//     flexShrink: 1,
//   },
//   playerContainer: {
//     alignItems: 'center',
//   },
//   playButton: {
//     backgroundColor: '#FFF',
//     borderRadius: 40,
//     padding: 15,
//     marginVertical: 10,
//     elevation: 2,
//   },
//   progressBar: {
//     width: '100%',
//     height: 40,
//     marginVertical: 10,
//   },
//   timeContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     width: '100%',
//   },
//   timeText: {
//     color: '#FFF',
//     fontSize: 12,
//   },
//   uploadProgressContainer: {
//     marginVertical: 10,
//   },
//   uploadProgressText: {
//     color: '#FFF',
//     fontSize: 12,
//     marginBottom: 5,
//   },
//   uploadProgressBar: {
//     height: 4,
//     borderRadius: 2,
//   },
//   errorContainer: {
//     alignItems: 'center',
//     padding: 10,
//   },
//   errorText: {
//     color: '#FF6B6B',
//     fontSize: 14,
//     marginBottom: 10,
//     textAlign: 'center',
//   },
//   retryButton: {
//     backgroundColor: '#1B97BB',
//     borderRadius: 5,
//   },
//   retryButtonText: {
//     color: '#FFF',
//     fontSize: 14,
//   },
//   loadingText: {
//     color: '#FFF',
//     marginTop: 10,
//     textAlign: 'center',
//   },
// });

// export default AudioPlayer;



import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity, Alert } from 'react-native';
import { Audio } from 'expo-av';
import * as FileSystem from 'expo-file-system';
import { Ionicons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import * as DocumentPicker from 'expo-document-picker';
import { ProgressBar, Button } from 'react-native-paper';
import ApiService from './ApiService';
import AppData from './AppData';
import axios from 'axios';

const AudioPlayer = () => {
  const [sound, setSound] = useState(null);
  const [audioUrl, setAudioUrl] = useState(null);
  const [audioFileName, setAudioFileName] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [role, setRole] = useState(null);

  useEffect(() => {
    const initializePlayer = async () => {
      try {
        const userRole = await AppData.getRole();
        setRole(userRole);
        await fetchLatestAudio();
      } catch (err) {
        handleError('Initialization failed', err);
      }
    };

    initializePlayer();

    // Cleanup: unload sound when component unmounts
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Downloads the remote audio file to the cache directory and returns the local URI
  const downloadAudioFile = async (remoteUri) => {
    try {
      const fileName = remoteUri.split('/').pop();
      const localUri = `${FileSystem.cacheDirectory}${fileName}`;

      // Check if the file already exists locally
      const fileInfo = await FileSystem.getInfoAsync(localUri);
      if (fileInfo.exists) {
        return localUri;
      }

      // Download the file to the local cache directory
      const downloadResult = await FileSystem.downloadAsync(remoteUri, localUri);
      return downloadResult.uri;
    } catch (err) {
      throw new Error(`Download failed: ${err.message}`);
    }
  };

  // Fetches the latest audio data from the API, then prepares it for playback
  const fetchLatestAudio = async () => {
    try {
      setIsLoading(true);
      setError('');
  
      const response = await ApiService.getLatestAudio();
      console.log("ruban",response);
      const responseData = response.data;
  
      const audioData = responseData.result || responseData.data || responseData;
      if (!audioData) {
        throw new Error('Invalid audio data structure');
      }
  
      const rawUrl = audioData.fileUrl || audioData.url || audioData.videoUrl;
      
      if (!rawUrl) {
        throw new Error('No audio URL found');
      }
  
      // Assume rawUrl is absolute
      const secureUrl = rawUrl.startsWith('http:') ? rawUrl.replace('http:', 'https:') : rawUrl;
      setAudioUrl(secureUrl);
      setAudioFileName(audioData.filename || 'Recording.mp3');
  
      await prepareAudio(secureUrl);
    } catch (err) {
      handleError('Failed to load audio', err);
    } finally {
      setIsLoading(false);
    }
  };
  

  // Prepares the audio for playback by setting up the audio mode and loading the file.
  // This version downloads the file locally first.
  const prepareAudio = async (url) => {
    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        playsInSilentModeIOS: true,
        staysActiveInBackground: true,
      });

      // Download the audio file to local cache
      const localAudioUri = await downloadAudioFile(url);

      const { sound: audioSound } = await Audio.Sound.createAsync(
        { uri: localAudioUri },
        { shouldPlay: false },
        handlePlaybackStatusUpdate
      );

      setSound(audioSound);
    } catch (err) {
      handleError('Audio preparation failed', err);
    }
  };

  // Updates playback position and duration as the audio plays.
  const handlePlaybackStatusUpdate = (status) => {
    if (status.isLoaded) {
      setPosition(status.positionMillis);
      setDuration(status.durationMillis || 0);

      if (status.didJustFinish) {
        setIsPlaying(false);
      }
    } else if (status.error) {
      console.error('Playback Error:', status.error);
    }
  };

  // Toggles play/pause functionality.
  const handlePlayPause = async () => {
    if (!sound) return;

    try {
      if (isPlaying) {
        await sound.pauseAsync();
      } else {
        await sound.playAsync();
      }
      setIsPlaying(!isPlaying);
    } catch (err) {
      handleError('Playback error', err);
    }
  };

  // Select an audio file from the device and upload it.
  const handleSelectAudioFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'audio/*',
        copyToCacheDirectory: false,
      });

      if (result.type === 'success') {
        await postAudioFile(result);
      }
    } catch (error) {
      handleError('File selection failed', error);
    }
  };

  // Uploads the selected audio file to the API.
  const postAudioFile = async (audioFile) => {
    try {
      setUploading(true);
      setUploadProgress(0);

      const formData = new FormData();
      formData.append('audio', {
        uri: audioFile.uri,
        type: audioFile.mimeType || 'audio/mpeg',
        name: audioFile.name || `recording-${Date.now()}.mp3`,
      });

      await ApiService.postUploadAudio(formData, {
        onUploadProgress: (progressEvent) => {
          const progress = progressEvent.loaded / progressEvent.total;
          setUploadProgress(progress);
        },
      });

      Alert.alert('Success', 'Audio uploaded successfully!');
      await fetchLatestAudio();
    } catch (error) {
      handleError('Upload failed', error);
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  // Generic error handler that logs and alerts errors.
  const handleError = (message, error) => {
    console.error(`${message}:`, error.response?.data || error.message);
    setError(`${message}: ${error.message}`);
    Alert.alert('Error', message);
  };

  // Format milliseconds into minutes:seconds.
  const formatTime = (millis) => {
    const minutes = Math.floor(millis / 60000);
    const seconds = ((millis % 60000) / 1000).toFixed(0);
    // Ensure seconds are two digits
    const paddedSeconds = seconds.toString().padStart(2, '0');
    return `${minutes}:${paddedSeconds}`;
  };

  // Seek to a specific position in the audio.
  const handleSeek = async (value) => {
    if (sound) {
      try {
        await sound.setPositionAsync(value);
      } catch (err) {
        handleError('Seek failed', err);
      }
    }
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#1B97BB" />
        <Text style={styles.loadingText}>Loading audio...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {uploading && (
        <View style={styles.uploadProgressContainer}>
          <Text style={styles.uploadProgressText}>
            Uploading... {Math.round(uploadProgress * 100)}%
          </Text>
          <ProgressBar 
            progress={uploadProgress} 
            color="#1B97BB" 
            style={styles.uploadProgressBar} 
          />
        </View>
      )}

      <View style={styles.header}>
        <Text style={styles.title}>{audioFileName}</Text>
      </View>

      {error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <Button 
            mode="contained" 
            onPress={fetchLatestAudio}
            style={styles.retryButton}
            labelStyle={styles.retryButtonText}
          >
            Retry
          </Button>
        </View>
      ) : (
        <View style={styles.playerContainer}>
          <TouchableOpacity 
            onPress={handlePlayPause}
            style={styles.playButton}
          >
            <Ionicons
              name={isPlaying ? 'pause' : 'play'}
              size={36}
              color="#1B97BB"
            />
          </TouchableOpacity>

          <Slider
            style={styles.progressBar}
            minimumValue={0}
            maximumValue={duration}
            value={position}
            onSlidingComplete={handleSeek}
            minimumTrackTintColor="#1B97BB"
            maximumTrackTintColor="#FFFFFF80"
            thumbTintColor="#1B97BB"
          />

          <View style={styles.timeContainer}>
            <Text style={styles.timeText}>{formatTime(position)}</Text>
            <Text style={styles.timeText}>{formatTime(duration)}</Text>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#2C3E50',
    borderRadius: 15,
    padding: 20,
    margin: 10,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  title: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
    flexShrink: 1,
  },
  playerContainer: {
    alignItems: 'center',
  },
  playButton: {
    backgroundColor: '#FFF',
    borderRadius: 40,
    padding: 15,
    marginVertical: 10,
    elevation: 2,
  },
  progressBar: {
    width: '100%',
    height: 40,
    marginVertical: 10,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  timeText: {
    color: '#FFF',
    fontSize: 12,
  },
  uploadProgressContainer: {
    marginVertical: 10,
  },
  uploadProgressText: {
    color: '#FFF',
    fontSize: 12,
    marginBottom: 5,
  },
  uploadProgressBar: {
    height: 4,
    borderRadius: 2,
  },
  errorContainer: {
    alignItems: 'center',
    padding: 10,
  },
  errorText: {
    color: '#FF6B6B',
    fontSize: 14,
    marginBottom: 10,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#1B97BB',
    borderRadius: 5,
  },
  retryButtonText: {
    color: '#FFF',
    fontSize: 14,
  },
  loadingText: {
    color: '#FFF',
    marginTop: 10,
    textAlign: 'center',
  },
});

export default AudioPlayer;



// components/audioplayer.js

