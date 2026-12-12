# 유전체학 기말 튜터 (W9–W15)

Introduction to Genomics and Lab 기말(12/14) 대비용 정적 웹앱. 서버·빌드 없이 브라우저에서 바로 동작하며, 기록은 브라우저 localStorage(`gnt.v1`)에 저장됩니다.

**바로 열기:** https://ywnoh-723.github.io/genomics-tutor/

휴대폰: Android Chrome 메뉴 → "앱 설치", iPhone Safari 공유 → "홈 화면에 추가". 설치 후 오프라인 사용 가능.
학습 기록은 기기(브라우저)마다 저장됩니다. 기기를 옮길 때는 오답 노트 탭의 '기록 백업' / '기록 복원'을 쓰세요.

## 로컬 실행

논문·웹 출처 슬라이드 그림(`figs/`)은 이 방법으로 열 때만 보입니다.

```powershell
python -m http.server 8766 --directory genomics-tutor
```

그다음 http://localhost:8766 을 엽니다. HTTPS로 배포하면 서비스 워커가 켜져 오프라인·홈 화면 설치(PWA)가 됩니다.

## 구성

| 탭 | 내용 |
|---|---|
| 전체 지도 | 8개 강의(W9, W10, W11, W12, W13, W14-1, W14-2, W15)와 43개 섹션을 잇는 39개 연결(코드 다이어그램), 추천 학습 경로 6개 |
| 단원 학습 | 섹션별 요약·흐름·핵심 포인트·비교표·교과서 그림 90개와 공개 라이선스 그림 84개(누르면 크게 보기)·강의안에서 함께 볼 그림 목록·시험 포인트·서술형 대비, 다른 단원과의 연결 |
| 암기 카드 | 164장. 용어↔정의 양방향, ★출제 예상·아직 모름 필터. 키보드: Space 뒤집기, 1 모름, 2 알아요 |
| 퀴즈 | 222문제(정리 노트 객관식 84 + 추가 138). 연습·모의고사·오답만 모드, 단원별 정답률 |
| 오답 노트 | 틀린 문제 모아보기, Word(.docx)·텍스트 내보내기, 단원 요약 노트 Word 저장, 기록 백업·복원 |

## 파일

- `content.js`, `content2.js`: 단원(`CH`), 섹션(`SECS`), 연결(`LINKS`), 경로(`PATHS`)
- `open.js`, `open/`: Wikimedia Commons의 공개 라이선스 그림(CC0·퍼블릭 도메인·CC BY·CC BY-SA). 그림마다 작성자·라이선스·원본 페이지를 표시
- `figs.js`: 섹션별로 강의안의 어느 슬라이드(주차·페이지) 그림을 함께 보면 좋은지 적은 목록. AI 생성으로 보이는 슬라이드는 뺐음
- `tb/`: 강의안에 실린 교과서 그림(주로 Brown, *Genomes 4*; Alberts et al., *Molecular Biology of the Cell 6e*)을 잘라낸 것. 공개 사이트에 표시
- `figs/`, `figs-local.js`: 논문·웹 출처 슬라이드 그림. **git에 올리지 않으며**(.gitignore) 이 컴퓨터에서 로컬로 열 때만 보임. `tools/figs/`의 `figlist.py`·`crop.py`로 다시 만들 수 있음
- `cards.js`, `quiz.js`: `tools/build_data.py`가 생성. 직접 고치지 말고 스크립트를 고친 뒤 다시 실행
- `app.js`, `styles.css`, `index.html`: 화면
- `sw.js`: 오프라인 캐시. 배포 파일이 바뀌면 `VERSION`을 올릴 것

## 데이터 다시 만들기

```powershell
python genomics-tutor/tools/build_data.py
```

문제 id는 "섹션 id + 섹션 내 순서"라서, 새 문제는 `EXTRA` 목록 끝에 추가해야 기존 오답 기록이 어긋나지 않습니다.

## 출처와 한계

- W9–W14-2: 강의 정리 노트와 슬라이드 기반. W15는 슬라이드만으로 작성.
- 공개 그림은 각 라이선스 조건(저작자 표시 등)에 따라 실었습니다. 그림 아래 링크에서 원본과 라이선스를 확인할 수 있습니다.
- 정리 노트 객관식의 정답·해설은 노트에 답이 없어 직접 단 것이므로, 의심되면 강의자료로 확인하세요.
