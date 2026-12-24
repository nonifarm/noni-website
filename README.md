# noni.farm

noni의 웹사이트입니다. 빌드 과정 없이 `main`에 올리면 GitHub Pages가 https://noni.farm 에 그대로 보여 줍니다.

- `index.html` 한국어, `en/` English, `ja/` 日本語, `zh/` 简体中文. 문구를 바꿀 때는 네 파일을 함께 고칩니다.
- 문구 속의 noni는 글자가 아니라 로고입니다. 새로 넣을 때는 이미 있는 `<span class="n">…</span>`을 복사해서 씁니다.
- `assets/site.css`, `assets/site.js` 모든 언어가 함께 쓰는 스타일과 동작.
- `assets/img/` 제품 이미지(3D 렌더링). 실제 사진이 나오면 같은 이름으로 바꾸면 됩니다.
- `assets/noni-black-logo.svg`, `assets/noni-white-logo.svg` 로고 원본. 모양을 고치지 않습니다.
- `assets/fonts/` Elms Sans (SIL Open Font License, `OFL.txt`).
- `404.html` 예전 사이트 주소(`phone.html` 등)를 새 위치로 보냅니다.
- `CNAME` 도메인 연결. 지우면 noni.farm이 끊깁니다.
