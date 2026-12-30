# 다이빙 콘텐츠 이전

`content/`에 한국어 원본 37편, 영어 원본 23편, 원본 이미지 59개를 보존했다. Markdown의 제목, 날짜, 카테고리, slug와 기타 메타데이터는 원본 그대로다. `legacy-public/`과 `legacy-generated/`에는 기존 로컬 작업 디렉터리의 파생 리소스와 데이터를 보존했다.

`route-map.json`은 기존 한국어 공개 URL과 원본 파일을 연결한다. 영어 원본은 기존 Astro 빌드에서 공개 경로를 생성하지 않아 URL을 비워뒀다. 이미지 참조 94건은 복사본에 존재하고, 사이트 내부 링크 2건은 보존된 경로와 일치한다. 각 파일은 복사 직후 바이트를 비교했다. 이 디렉터리에서 `shasum -a 256 -c SHA256SUMS`로 다시 확인할 수 있다.

## 배포 전 확인

기존 `/scuba`와 개별 글, 언어 접두어가 붙은 옛 다이빙 경로는 GitHub Pages의 404 페이지로 처리한다. RSS와 사이트맵에서도 제외한다. 404가 이어지면 검색 색인과 기존 유입을 잃을 수 있으므로 메인 사이트 개편을 배포하기 전에 이 전환 시점을 확인한다. 배포 후 대표 경로의 실제 HTTP 상태와 Search Console을 확인한다. [GitHub Pages 404 문서](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site)

## 후속 작업

1. 스쿠버와 프리다이빙을 아우르는 사이트의 범위를 정하고 `dive.taehoonkwon.com`과 독립 도메인 중에서 결정한다.
2. 독립 저장소를 만든 후 `content/`를 상대경로 구조 그대로 가져온다. 파생 리소스는 기존 링크 복원에 필요한 경우 활용한다.
3. 브랜드와 디자인, 분류 체계, 언어별 발행 범위를 설계한다. 이미지, 내부 링크, 수식, 메타데이터를 검증한다.
4. 새 주소를 확정한 뒤 `route-map.json`에 개별 목적지를 추가하고, 실제 HTTP 301을 지원하는 호스팅 또는 엣지에서 적용한다. 새 canonical, 사이트맵과 Search Console을 확인한다.
5. 새 사이트가 공개되면 메인 사이트 About에서 연결할 위치를 결정한다.
