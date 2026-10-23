# Quad D 개발 기록

Quad D의 게임은 이 GitHub 계정에서 개발하고 있습니다.
이 문서는 게임 구현과 기술 자료를 찾으시는 분을 위한 안내입니다.

## 게임별 구현과 검증

| 게임 | 구현 내용 | 기록 |
| --- | --- | --- |
| Pawblossom Puzzle | TypeScript·Phaser·Capacitor 기반 매치3 퍼즐. 연쇄·특수블록, 10개 스테이지, 영어·한국어 | [보드 엔진](https://github.com/ChoiDaeYoung-94/Pawblossom-Puzzle/blob/main/src/core/BoardEngine.ts) · [개발 계획](https://github.com/ChoiDaeYoung-94/Pawblossom-Puzzle/blob/main/docs/roadmap.ko.md) |
| Sudden Force FPS | Unity 6·Photon Fusion 2 기반 멀티플레이. 호스트 사격 판정, 부위별 피해, 리스폰, 경기 HUD | [전투 코드](https://github.com/ChoiDaeYoung-94/sudden-force-fps/blob/main/Assets/Scripts/Creature/Player/GamePlayerNetworkData.cs) · [배포 기록](https://github.com/ChoiDaeYoung-94/sudden-force-fps/blob/main/ANDROID_RELEASE_CHECKLIST.md) · [멀티플레이 검증](https://github.com/ChoiDaeYoung-94/sudden-force-fps/blob/main/MULTIPLAYER_TEST_PLAN.md) |
| Monster Tamer | Unity 6·PlayFab·Unity IAP 기반 액션 게임. 포획·동료·성장, 계정·저장, 광고·구매 연동 | [핵심 코드](https://github.com/ChoiDaeYoung-94/Tamer/tree/main/Assets/Scripts/Creatures) · [복구 기록](https://github.com/ChoiDaeYoung-94/Tamer/blob/main/docs/revival/recovery-execution-backlog.ko.md) |

구현·검증 범위는 각 저장소의 문서를 기준으로 확인해 주세요. 내부 테스트는 정식 출시를 뜻하지 않습니다.

## 시스템과 도구

| 프로젝트 | 내용 | 살펴보기 |
| --- | --- | --- |
| [Skill System](https://github.com/ChoiDaeYoung-94/skill-system) | Actor·Skill·Effect 분리, CSV 기반 스킬 설정 | [핵심 코드](https://github.com/ChoiDaeYoung-94/skill-system/blob/main/Assets/Scripts/Skill.cs) · [시연 영상](https://github.com/user-attachments/assets/7f3320d5-8082-458e-a63d-24321c552966) |
| [Incremental](https://github.com/ChoiDaeYoung-94/incremental) | 2D 방치형 게임 기반, 풀링·로그인·저장·UI | [플레이 영상](https://user-images.githubusercontent.com/66999597/215687283-d704df78-6818-46a8-8b24-f8daa84d277e.mp4) |
| [unity-cicd](https://github.com/ChoiDaeYoung-94/unity-cicd) | Python CLI·GitHub Actions 기반 Unity 빌드 자동화 | 기존 App Center 배포 구현 기록 포함 |
| [project-base](https://github.com/ChoiDaeYoung-94/project-base) | 공통 씬·스크립트·프리팹을 모은 프로젝트 시작 기반 | 재사용 에셋 모음 |
| [Quad D Intro](../unity/com.quadd.intro/README.md) | 스튜디오 영상·효과음·씬 생성 도구 | Unity 6용 공통 패키지 |

## 개발자와 사용 기술

개발자 **ChoiDaeYoung** · 게임플레이와 게임 시스템을 구현합니다.

| 분야 | 기술 |
| --- | --- |
| 게임 | Unity · C# · Phaser · TypeScript |
| 모바일 | Android · Capacitor |
| 네트워크·서비스 | Photon Fusion · PlayFab · Unity IAP |
| 자동화 | GitHub Actions · Python |

[개발 블로그](https://young-94.tistory.com/) · [전체 저장소](https://github.com/ChoiDaeYoung-94?tab=repositories) · [Quad D 홈](../README.md)
