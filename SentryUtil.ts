import * as Sentry from '@sentry/react-native';
// dev와 production을 구분하기 위한 변수
const isTestMode = false;
const DSN =
  'https://5f277f0d591adc2901acdc5aad18b5c3@o4510973132537856.ingest.us.sentry.io/4510973133914112';

// 센트리 SDK 초기화
export function initSentry() {
  Sentry.init({
    dsn: DSN,
    environment: isTestMode || __DEV__ ? 'dev' : 'production',
    attachStacktrace: true,
    ignoreErrors: [
      'Network request failed',
      "JSON Parse error: Unrecognized token '<'",
    ],
  });
}
// 센트리의 tag 설정
export function setSentryTags(tags: { [key: string]: string }) {
  Sentry.setTags(tags);
}

// 센트리의 user 정보 설정
export function setSentryUserInfo(userInfo: Sentry.User) {
  Sentry.setUser(userInfo);
}
// 센트리의 message, data, error를 커스텀하여 보내는 함수
export function reportSentryLog(data: any, error: any, isException: boolean) {
  let functionTitle = '';
  let customerMsg = '';
  const errorType = isException === true ? error.name : ' RequestFail ';
  const logData = typeof data === 'object' ? JSON.stringify({ data }) : data;
  const logTitle = `[ Custom Event ] ${functionTitle} - ${errorType} -
${customerMsg}`;
  Sentry.captureEvent({
    message: logTitle,
    extra: {
      data: logData,
      error,
    },
  });
}
// 센트리에 테스트용 에러
export function reportSentryError(error: any) {
  Sentry.captureException(error);
}
// 센트리 테스트용 네이티브 에러
export const testCrash = () => {
  Sentry.nativeCrash();
};
