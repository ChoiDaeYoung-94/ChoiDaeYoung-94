# Quad D — 브랜드와 인트로

![Quad D identity](quad-d-brand-board.png)

**네 개의 D, 하나의 즐거운 시작.**
같은 D 네 개를 회전해 조립한 심볼입니다. 작은 부품이 모여 하나의 게임이 된다는 이미지를 담았습니다.
대외 이름은 **Quad D**, 한글 이름은 **쿼드디**로 사용합니다.

## 바로 사용하기

| 파일 | 용도 |
| --- | --- |
| [프로필 배너 PNG](quad-d-banner.png) | GitHub 프로필 상단 |
| [아바타 PNG](quad-d-avatar.png) | 프로필·앱·개발 도구 아이콘 |
| [투명 심볼 PNG](quad-d-mark-orange.png) · [SVG 원본](quad-d-mark-orange.svg) | 게임·문서·이미지에 배치 |
| [밝은 심볼](quad-d-mark-light.svg) · [어두운 심볼](quad-d-mark-dark.svg) | 단색 적용 |
| [심볼+이름 투명 PNG](quad-d-lockup.png) · [SVG](quad-d-lockup.svg) | 어두운 배경용 가로 로고 |
| [인트로 MP4](../unity/com.quadd.intro/Runtime/Resources/QuadD/QuadDIntro.mp4) | 1920×1080 · 30fps · 3.4초 · 효과음 포함 |
| [인트로 반복 미리보기 GIF](quad-d-intro-preview.gif) | 빠른 시안 확인, 소리 없음 |
| [브라우저 미리보기](intro-preview.html) | 로컬에서 열어 영상·음량 확인 |
| [Unity 설치 안내](../unity/com.quadd.intro/README.md) | Git URL로 재사용 가능한 패키지 |

## 시각 규칙

- Orange `#FF8A4C` / Ink `#10151C` / Warm white `#F5F2EB`
- 심볼 네 조각의 회전과 간격은 유지합니다. 심볼 높이의 약 15% 이상 여백을 둡니다.
- 장식·그림자 없이 사용합니다. 밝은 바탕에서는 어두운 심볼을 사용해도 됩니다.
- 이름은 `Quad D`로 표기합니다. `DDDD`는 이름의 개념을 설명할 때 사용합니다.

## 인트로 타이밍

0.24초부터 D 네 개가 0.22초 간격으로 모입니다. 1.23초부터 이름이 나타납니다.
완성된 로고를 잠시 유지한 뒤 2.95~3.4초에 배경으로 사라집니다.
효과음은 직접 합성했으며 별도 음원 샘플을 사용하지 않았습니다.

![인트로 미리보기](quad-d-intro-preview.gif)

## 수정과 재생성

`tools/build-brand.cjs`가 SVG 원본과 PNG·MP4를 생성합니다. Node.js와 `sharp`, `ffmpeg`가 필요합니다.
`tools/build-audio.py`는 Python 표준 라이브러리만으로 효과음을 생성합니다.

```powershell
python tools/build-audio.py
$env:QUADD_FFMPEG = 'ffmpeg 실행 파일의 절대 경로'
node tools/build-brand.cjs
python tools/build-preview.py
```

생성형 이미지 도구로 탐색한 시안은 `concepts`에 원본 그대로 보관했습니다.
실제 사용 에셋은 그 방향을 참고해 별도로 작성한 수정 가능한 SVG와 그 출력물입니다.
시안 프롬프트는 [concepts/prompt.txt](concepts/prompt.txt)에 기록했습니다.
코드와 이미지는 이 스튜디오 소유자의 게임에 사용할 수 있으며, 제3자의 브랜드 도용을 허용하지 않습니다.
[사용 안내](../unity/com.quadd.intro/LICENSE.md)
