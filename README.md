# 조배훈 (Baehun Jo) — Semiconductor & Photonics Portfolio

이력서 · LinkedIn · 채용 지원서에 바로 첨부할 수 있도록 설계된 **공개용 엔지니어 포트폴리오 웹사이트**입니다.

- **핵심 특징**
  - 채용담당자/면접관 10초 스캔용 **4대 정량 KPI** (`CD 오차 67%↓`, `TRM 34.08°C`, `30 Run·8W Python 수율`, `수상 5회 + JMP CDAJ-I`)
  - **대표 프로젝트 5선** + 자체 공학 도식 SVG + 클릭 시 **STAR 상세 모달**
  - **한국어(KR) / 영문(EN) 1-클릭 전환** (외국계 장비사 지원 대응)
  - **라이트 / 다크 랩 모드** + **`🖨 PDF 저장`** (A4 이력서 인쇄 최적화)
  - **프라이버시 준수**: 전화번호·주소·원본 성적서·내부 랩실 정보는 일절 포함하지 않음

---

## 🚀 무료 영구 공개 URL 띄우기 (GitHub Pages — 1분 컷)

### 방법 A (가장 깔끔한 주소 추천): `https://hoonijo.github.io`
1. GitHub(`hoonijo` 계정)에서 **Public** 새 레포지토리 이름을 정확히 **`hoonijo.github.io`** 로 생성합니다. *(Add a README 체크 해제)*
2. 아래 명령어로 이 폴더를 푸시합니다:
   ```powershell
   git remote add origin https://github.com/hoonijo/hoonijo.github.io.git
   git push -u origin main
   ```
3. GitHub 레포 → **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `/ (root)` → Save**
4. 약 1분 뒤 **`https://hoonijo.github.io`** 로 영구 무료 접속됩니다!

### 방법 B (서브 경로): `https://hoonijo.github.io/portfolio/`
1. Public 레포 이름을 `portfolio`로 생성한 뒤 `origin`에 연결해 푸시하고 위와 동일하게 Pages를 켜면 됩니다.

---

## ✏️ 내용 수정 방법
- 텍스트·연락처·프로젝트 수치 수정: [`data.js`](./data.js) 파일 하나만 수정 후 `git commit` & `git push`하면 1분 안에 자동 반영됩니다.
- 로컬 미리보기: `node tools/preview.mjs` → `http://127.0.0.1:4174`
