// /**
//  * Sample React Native App
//  * https://github.com/facebook/react-native
//  *
//  * @format
//  */

/*
import React, { useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import * as Sentry from '@sentry/react-native';
import {
  initSentry,
  setSentryTags,
  setSentryUserInfo,
  reportSentryLog,
  reportSentryError,
  testCrash,
} from './SentryUtil'; // SentryUtil 파일 경로에 맞게 수정하세요.

// 1. 앱 시작 시 Sentry 초기화
initSentry();

const App = () => {
  useEffect(() => {
    // 2. 앱 실행 시 기본 태그 및 유저 정보 세팅 (예시)
    setSentryTags({
      app_version: '1.0.0',
      build_type: __DEV__ ? 'debug' : 'release',
    });

    setSentryUserInfo({
      id: 'user_3446',
      email: 'Gus@example.com',
      username: 'GusTester',
    });
  }, []);

  // JS 에러 발생 테스트
  const handleJsError = () => {
    try {
      // 의도적 에러 발생
      const obj: any = {};
      obj.methodDoesNotExist();
    } catch (error) {
      reportSentryError(error);
      console.log('JS 에러가 Sentry로 전송되었습니다.');
    }
  };

  // 커스텀 로그 전송 테스트
  const handleCustomLog = () => {
    const dummyData = { itemId: 45, category: 'books', price: 15000 };
    reportSentryLog(dummyData, null, false);
    console.log('커스텀 로그(Message)가 전송되었습니다.');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.header}>Sentry Integration Test</Text>
        
        <View style={styles.buttonContainer}>
          <TestButton 
            title="1. Throw JS Error" 
            onPress={handleJsError} 
            color="#E74C3C" 
          />
          
          <TestButton 
            title="2. Send Custom Log" 
            onPress={handleCustomLog} 
            color="#3498DB" 
          />

          <TestButton 
            title="3. Report Sentry Error" 
            onPress={() => reportSentryError(new Error("Manual Error Report"))} 
            color="#9B59B6" 
          />

          <TestButton 
            title="4. Trigger Native Crash" 
            onPress={() => testCrash()} 
            color="#2C3E50" 
          />
          <Text style={styles.note}>
            * Native Crash 실행 후에는 앱을 재시작해야 전송됩니다.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// 공통 버튼 컴포넌트
const TestButton = ({ title, onPress, color }: any) => (
  <TouchableOpacity 
    style={[styles.button, { backgroundColor: color }]} 
    onPress={onPress}
  >
    <Text style={styles.buttonText}>{title}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F5F5F5' },
  container: { padding: 20, alignItems: 'center' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 30, marginTop: 20 },
  buttonContainer: { width: '100%' },
  button: {
    padding: 15,
    borderRadius: 8,
    marginVertical: 10,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
  },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  note: { marginTop: 10, color: '#7F8C8D', fontSize: 12, textAlign: 'center' }
});

// 3. Sentry.wrap으로 루트 컴포넌트 감싸기 (성능 측정 및 에러 캡처 강화)
export default Sentry.wrap(App);

*/

import React, { useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
// 작성하신 유틸리티 함수들을 utils/crashlytics.ts에 저장했다고 가정합니다.
import {
  logCustomError,
  forceCrash,
  setUserId,
  setAttributes,
  setCrashlyticsCollectionEnabled,
} from './CrashlyticsUtil'; 

export default function App() {
  useEffect(() => {
    // 1. 초기 설정: 데이터 수집 활성화 (GDPR 등을 고려해 동의 후 활성화 권장)
    setCrashlyticsCollectionEnabled(true);
    
    // 일반적인 앱 실행 로그
    logCustomError('App started and Crashlytics initialized');
  }, []);

  // 사용자 로그인 시뮬레이션 함수
  const handleUserSignIn = async () => {
    const mockUser = {
      id: 'dev_user_777',
      email: 'tester@example.com',
      role: 'author',
      chapter: '05',
    };

    try {
      // 2. 작성하신 유틸리티를 이용해 사용자 정보 바인딩
      await setUserId(mockUser.id);
      await setAttributes({
        email: mockUser.email,
        role: mockUser.role,
        book_chapter: mockUser.chapter,
      });
      
      Alert.alert('성공', 'Crashlytics에 사용자 정보가 설정되었습니다.');
    } catch (e) {
      logCustomError(`Login context setup failed: ${e}`);
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.title}>Crashlytics Debug Menu</Text>
          
          <View style={styles.buttonGroup}>
            {/* 사용자 정보 설정 버튼 */}
            <MenuButton
              title="1. Set User Context"
              onPress={handleUserSignIn}
              color="#3498db"
            />

            {/* 커스텀 에러 기록 버튼 (앱은 꺼지지 않음) */}
            <MenuButton
              title="2. Log Custom Error"
              onPress={() => logCustomError('This is a non-fatal custom error')}
              color="#f39c12"
            />

            {/* 네이티브 크래시 유도 버튼 (앱 즉시 종료) */}
            <MenuButton
              title="3. Force Native Crash"
              onPress={() => {
                Alert.alert('위험', '앱이 즉시 종료됩니다. 계속하시겠습니까?', [
                  { text: '취소', style: 'cancel' },
                  { text: '종료', onPress: forceCrash, style: 'destructive' },
                ]);
              }}
              color="#e74c3c"
            />
          </View>
          
          <Text style={styles.footer}>
            참고: Crash 후 앱을 재시작해야 데이터가 Firebase로 전송됩니다.
          </Text>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

// 재사용 가능한 버튼 컴포넌트
const MenuButton = ({ title, onPress, color }: any) => (
  <TouchableOpacity
    activeOpacity={0.8}
    style={[styles.button, { backgroundColor: color }]}
    onPress={onPress}
  >
    <Text style={styles.buttonText}>{title}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    padding: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 40,
    color: '#2c3e50',
  },
  buttonGroup: {
    width: '100%',
  },
  button: {
    width: '100%',
    paddingVertical: 18,
    borderRadius: 12,
    marginBottom: 16,
    alignItems: 'center',
    // Android Shadow
    elevation: 4,
    // iOS Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  footer: {
    marginTop: 30,
    color: '#95a5a6',
    textAlign: 'center',
    lineHeight: 20,
  },
});