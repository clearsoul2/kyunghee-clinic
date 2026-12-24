# 경희바른한의원 홈페이지

Next.js, TypeScript, Tailwind CSS와 Lucide React로 만든 홈페이지입니다.

## 실행

Node.js를 설치한 뒤 프로젝트 폴더에서 다음 명령을 실행합니다.

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다. 배포용 빌드는 `npm run build`, 코드 검사는 `npm run lint`로 확인할 수 있습니다.

페이지의 내용은 `src/app/page.tsx`, 기본 스타일은 `src/app/globals.css`, 원장 사진은 `public/director.png`에서 수정합니다.

## Vercel 배포

프로젝트를 Git 저장소에 올린 후 Vercel에서 저장소를 가져오고 Next.js 기본 설정으로 배포합니다. Vercel 계정과 저장소 연결이 필요합니다. 공개 전에 진료 정보와 약력을 확인하고 의료광고 관련 규정을 검토하세요.
