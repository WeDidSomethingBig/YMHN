# 🚀 팀명: [큰일레슨]

> 저희 팀의 첫 번째 프로젝트입니다. 사용자의 삶에 긍정적인 영향을 주는 멋진 서비스를 만들기 위해 모였습니다.

<br>

## 🧑‍💻 팀원 소개 (Team Members)

| 역할 (Role) | 이름 (Name)
| :---: | :---: 
| `팀장` `프론트` | [김주희]
| `팀원` `백엔드` | [김성진]
| `팀원` `프론트` | [이유리]
| `팀원` `프론트` | [정민주]
| `팀원` `풀스택` | [최재혁]

<br>

## 🗓️ 개발 주기 (Development Cycle)

저희 프로젝트는 총 6주간 진행되며, 주차별 목표는 다음과 같습니다.

| 주차 | 기간 | 주요 목표 |
| :---: | :---: | :--- |
| **1주차** | 07.14 ~ 07.18 | 아이디어 구체화 및 최종 기획 확정, 기술 스택 선정, 와이어프레임, ERD 설계 |
| **2-3주차** | 07.21 ~ 08.01 | UI디자인, API 명세서, 핵심 기능 개발 (백엔드 API, 프론트엔드 UI) |
| **4주차** | 08.04 ~ 08.08 | 전체 기능 통합 및 1차 테스트, 버그 수정 및 고도화 |
| **5주차** | 08.11 ~ 08.15 | 최종 테스트 및 QA, 서비스 배포, 프로젝트 회고 및 발표 준비 |

<br>

## 📜 그라운드 룰 (Ground Rules)

원활한 협업을 위해 아래와 같은 규칙을 정합니다.

* **소통 규칙:**
    * 매일 오전 10시, 스탠드업 미팅을 통해 각자의 진행 상황과 이슈를 공유합니다.
    * 모든 소통은 기록을 위해 지라(JIRA)를 사용하는 것을 원칙으로 합니다.
    * 의견 충돌 시, 감정적인 대응을 지양하고 논리적인 근거를 바탕으로 토론합니다.

* **코드 컨벤션:**
```text
[JS Lint]
1. no-unused-vars : 선언 후 사용되지 않는 변수 금지
2. no-console : console.log 사용 금지
3. eqeqeq : == 대신 === 사용 권장(금지 아님)
4. no-undef : 선언되지 않은 변수 사용 금지
5. semi : 문장 끝에 세미콜론 강제
6. camelcase : 변수, 함수명을 camelCase로 작성
7. quotes : 큰따음표 대신 ' 작은 따음표 사용
8. no-var : var 금지, let/const만 사용
9. prefer-const : 재할당 없는 변수는 const 사용
10. arrow-body-style : 간단한 삼수는 중괄호 없이 한줄로 작성
11. max-len : 한줄에 100자 이상 금지

[React Lint]
1. react/jsx-filename-extension : .jsx 파일 확장자 사용
2. react/jsx-uses-react : jsx 사용시 react를 import한 것으로 간주
3. react/self-closing-comp : 내용 없는 태그는 self-closing 사용 <br />
4. react/destructuing-assignment : props/state는 구조 분해 할당 사용 권장
5. react/function-component-definition : 함수형 컴포넌트 사용 권장

[접근성 관련 규칙]
1. jsx-a11y/alt-text : <img> 태그에 alt 속성 필수
2. jsx-a11y/anchor-is-vaild : <a>는 href 필요
3. jsx-a11y/no-static-element-interactions : static 엘리먼트에 이벤트 바인팅 지양
```
```text
[Java Lint]

[naming]
1. package-naming: 패키지명은 모두 소문자, 복합어는 점으로 구분
2. class-naming: 클래스명은 UpperCamelCase 사용
3. method-naming: 메서드명은 lowerCamelCase 사용
4. CONSTANT_NAMING: 상수는 UPPER_CASE_WITH_UNDERSCORES 사용
5. exception-naming: 커스텀 예외는 ~Exception으로 끝나야 함

[code-style]
6. unused-imports: 사용하지 않는 import 금지
7. logging: System.out.println() 대신 slf4j 로그 사용
8. comparison: == 대신 .equals() 사용 (문자열/객체 비교 시)
9. dependency-injection: 필드 주입 금지, 생성자 주입 사용
10. builder-pattern: DTO 등은 Lombok의 @Builder 사용 권장

[architecture]
11. controller-responsibility: 요청/응답 처리만 담당
12. service-responsibility: 비즈니스 로직 처리
13. repository-responsibility: DB 접근만 담당
14. DTO: Entity와 DTO를 분리하여 사용

[test]
15. unit-test: @SpringBootTest 지양, @WebMvcTest, @DataJpaTest 등으로 단위 테스트 수행

[secure]
16. env: 민감 정보는 Git에 업로드되지 않도록 환경변수 또는 설정 파일로 분리 관리

[tools]
17. bad-smell: SonarLint 등 정적 분석 도구를 통해 코드 품질 점검
```

* **Git 컨벤션:**
```text
## 티켓 링크

## 개요

<!---- 변경 사항 및 관련 이슈에 대해 간단하게 작성해주세요. 어떻게보다 무엇을 왜 수정했는지 설명해주세요. -->

<!---- Resolves: #(Isuue Number) -->

## PR 유형

어떤 변경 사항이 있나요?

- [ ] 새로운 기능 추가
- [ ] 버그 수정
- [ ] CSS 등 사용자 UI 디자인 변경
- [ ] 코드에 영향을 주지 않는 변경사항(오타 수정, 탭 사이즈 변경, 변수명 변경)
- [ ] 코드 리팩토링
- [ ] 주석 추가 및 수정
- [ ] 문서 수정
- [ ] 테스트 추가, 테스트 리팩토링
- [ ] 빌드 부분 혹은 패키지 매니저 수정
- [ ] 파일 혹은 폴더명 수정
- [ ] 파일 혹은 폴더 삭제

## 작업 내용

<!-- 작업 사항에 대한 설명을 적어주세요 -->

## 스크린샷

<!-- 작업물에 대한 스크린샷을 첨부해주세요 -->

## 공유사항 to 리뷰어

<!-- 리뷰어가 중점적으로 봐주었으면 좋겠는 부분을 적어주세요 -->
<!-- 논의할 사항이 있다면 적어주세요 -->

## PR Checklist

PR이 다음 요구 사항을 충족하는지 확인하세요.

- [ ] 커밋 메시지 컨벤션에 맞게 작성했습니다. Commit message convention 참고 (Ctrl + 클릭하세요.)
- [ ] 변경 사항에 대한 테스트를 했습니다.(버그 수정/기능에 대한 테스트).
```

<br>

---
> ✨ 이 문서는 프로젝트 주제가 확정되는 대로 상세 내용으로 업데이트될 예정입니다.