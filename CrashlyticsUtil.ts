import crashlytics from '@react-native-firebase/crashlytics';

// 크래시리틱스의 커스텀 에러 로그
export const logCustomError = async (message: string) => {
  await crashlytics().log(message);
  await crashlytics().recordError(new Error(message));
};
// 크래시리틱스의 테스트용 에러
export const forceCrash = () => {
  crashlytics().crash();
};
// 크래시리틱스의 속성 설정
export const setAttribute = async (name: string, value: string) => {
  await crashlytics().setAttribute(name, value);
};
// 크래시리틱스의 속성을 객체로 설정
export const setAttributes = async (object: { [key: string]: string }) => {
  await crashlytics().setAttributes(object);
};
// 크래시리틱스의 사용자 id 설정
export const setUserId = async (userId: string) => {
  await crashlytics().setUserId(userId);
};
// 크래시리틱스의 data collection 사용 여부 설정
export const setCrashlyticsCollectionEnabled = async (enabled: boolean) => {
  await crashlytics().setCrashlyticsCollectionEnabled(enabled);
};
