# Quad D Intro

네 개의 D가 조립되는 **3.4초 · 1920×1080 · 30fps** 스튜디오 인트로입니다.
H.264 MP4에 직접 합성한 짧은 효과음이 포함됩니다. Unity 6용입니다.

## 패키지로 설치

Unity Package Manager → `+` → **Install package from git URL**에 아래 주소를 입력합니다.

```text
https://github.com/ChoiDaeYoung-94/ChoiDaeYoung-94.git?path=/unity/com.quadd.intro#quad-d-intro-v0.1.0
```

1. `Tools → Quad D → Create Intro Scene`을 실행합니다. 열려 있는 씬의 변경은 먼저 저장합니다.
2. Build Settings 또는 Build Profiles의 Scene List에 생성된 인트로 씬을 첫 번째로, 게임 시작 씬을 두 번째로 추가하고 둘 다 활성화합니다.
3. 기본 설정은 재생 후 **빌드 목록의 다음 씬**으로 이동합니다. 특정 씬으로 이동하려면 `Quad D Intro` 오브젝트의 `Next Scene Name`을 지정합니다. 해당 씬도 빌드 목록에 있어야 합니다.
4. `Mute`와 `Volume`으로 소리를 조절합니다. 게임의 입력 액션/버튼에서 `QuadDIntro.Skip()`을 호출하면 건너뛸 수 있습니다.

패키지는 기존 프로젝트의 Build Settings를 자동 변경하지 않습니다. 새 씬은 `Assets/QuadD/Scenes`에 저장되며, 같은 이름의 기존 씬은 덮어쓰지 않습니다.
인트로 전용 씬에서 사용하세요. 이 컴포넌트는 부착된 카메라의 Culling Mask를 0으로 설정합니다.

## 영상만 가져오기

[`Runtime/Resources/QuadD/QuadDIntro.mp4`](Runtime/Resources/QuadD/QuadDIntro.mp4)를 내려받아 게임의 `Assets`에 넣고, 기존 VideoPlayer나 부트스트랩 흐름에 연결해도 됩니다.
브라우저 미리보기는 저장소의 [`brand/intro-preview.html`](../../brand/intro-preview.html)을 로컬에서 열면 됩니다.

## 동작과 검증 범위

Unity **6000.0.81f1**의 별도 프로젝트에서 패키지 설치, C# 컴파일, MP4 임포트(1920×1080), 메뉴를 통한 씬·필수 컴포넌트 생성을 확인했습니다.
브라우저에서는 3.4초 영상이 실제로 진행되고 끝까지 재생되는 것을 확인했습니다.
실제 게임의 Play Mode 및 기기별 씬 전환은 아직 검증하지 않았습니다.

- 영상 준비 실패·디코더 오류·시간 초과 시 다음 씬 이동을 시도합니다.
- `Time.timeScale`과 무관한 실제 시간으로 시간 초과를 처리합니다.
- 다음 씬을 지정하지 않은 단독 미리보기에서는 재생 후 현재 씬에 머뭅니다.
- 입력 패키지 의존성이 없으며, 자동 키보드/터치 건너뛰기는 추가하지 않았습니다.
- 가로·세로 화면에서 영상 비율을 유지합니다. 세로 화면은 여백이 생깁니다.
- Android/iOS 등 실제 출시 기기의 영상·소리·씬 전환은 각 게임에 설치한 뒤 확인해야 합니다.
- WebGL은 브라우저의 동영상/오디오 정책이 달라 별도 대응이 필요합니다. 현재 WebGL 검증은 하지 않았습니다.

## 업데이트

태그로 버전을 고정하므로 브랜드를 수정해도 기존 게임은 자동으로 바뀌지 않습니다.
업데이트 시 새 태그로 설치 주소를 변경하고 플레이와 씬 전환을 확인해 주세요.
