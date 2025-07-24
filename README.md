# 🚀 팀명: [큰일레슨]

> 저희 팀의 첫 번째 프로젝트입니다. 사용자의 삶에 긍정적인 영향을 주는 멋진 서비스를 만들기 위해 모였습니다.

## 🎯 프로젝트 명: [예매했냥?]
📌 프로젝트 설명

“예매했냥?”은 공연, 콘서트, 페스티벌 등 다양한 문화예술 이벤트에 대한 티켓 예매 일정을 관리하고, 나만의 관람 기록을 정리할 수 있는 마이 캘린더형 서비스입니다.

바쁜 일상 속 잊기 쉬운 티켓팅 오픈 일정, 예매한 공연 회차, 지인과 함께 가는 관람 일정까지 한 곳에서 관리하며,
티켓 등록, 일정 공유, 교환/양도 이력 기록 등 사용자 맞춤형 티켓 관리 경험을 제공합니다.

사용자는 직접 일정을 등록하거나, 공연 회차를 선택하여 자신만의 관람 캘린더를 꾸밀 수 있으며,
양도받은 티켓이나 친구와의 공유 일정도 함께 볼 수 있어 공연 예매와 관람 이후의 경험까지 연결하는 플랫폼입니다.

<br>

## 🧑‍💻 팀원 소개 (Team Members)

| 역할 (Role) | 이름 (Name)
| :---: | :---: 
| `팀장` `백엔드` | [김주희]
| `팀원` `백엔드` | [김성진]
| `팀원` `프론트` | [이유리]
| `팀원` `프론트` | [정민주]
| `팀원` `프론트` | [최재혁]
| `팀원` `풀스택` | [하규원]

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

🧩 JavaScript Lint
| 규칙 번호 | 규칙                 | 설명                                |
| ----- | ------------------ | --------------------------------- |
| 1     | `no-unused-vars`   | 선언 후 사용되지 않는 변수 금지                |
| 2     | `no-console`       | `console.log` 사용 금지               |
| 3     | `eqeqeq`           | `==` 대신 `===` 사용 권장               |
| 4     | `no-undef`         | 선언되지 않은 변수 사용 금지                  |
| 5     | `semi`             | 문장 끝에 세미콜론(`;`) 필수                |
| 6     | `camelcase`        | 변수 및 함수명은 `camelCase`로 작성         |
| 7     | `quotes`           | 작은따옴표 `' '` 사용 권장                 |
| 8     | `no-var`           | `var` 사용 금지 → `let` 또는 `const` 사용 |
| 9     | `prefer-const`     | 재할당 없는 변수는 `const` 사용             |
| 10    | `arrow-body-style` | 간단한 함수는 중괄호 없이 한 줄로 작성            |
| 11    | `max-len`          | 한 줄에 100자 이상 작성 금지                |

🧩 React Lint
| 규칙 번호 | 규칙                                    | 설명                                   |
| ----- | ------------------------------------- | ------------------------------------ |
| 1     | `react/jsx-filename-extension`        | `.jsx` 확장자 사용 권장                     |
| 2     | `react/jsx-uses-react`                | JSX 사용 시 `React` import 필요           |
| 3     | `react/self-closing-comp`             | 내용 없는 태그는 self-closing (`<br />`) 사용 |
| 4     | `react/destructuring-assignment`      | `props`, `state`는 구조 분해 할당 권장        |
| 5     | `react/function-component-definition` | 함수형 컴포넌트 사용 권장                       |

🧩 접근성 Lint (a11y)
| 규칙 번호 | 규칙                                        | 설명                    |
| ----- | ----------------------------------------- | --------------------- |
| 1     | `jsx-a11y/alt-text`                       | `<img>`에 `alt` 속성 필수  |
| 2     | `jsx-a11y/anchor-is-valid`                | `<a>`는 `href` 속성 필수   |
| 3     | `jsx-a11y/no-static-element-interactions` | static 요소에 이벤트 바인딩 지양 |


🧩 Java Lint

✅ Naming
- 패키지명: 소문자만 사용, 복합어는 .으로 구분

- 클래스명: UpperCamelCase

- 메서드명: lowerCamelCase

- 상수명: UPPER_CASE_WITH_UNDERSCORES

- 예외 클래스: ~Exception으로 끝나야 함

✅ Code Style

- 사용하지 않는 import 금지

- System.out.println() 금지 → slf4j 사용

- == 금지 → .equals() 사용 (문자열, 객체 비교 시)

- 필드 주입 금지 → 생성자 주입 사용

- DTO 등은 Lombok의 @Builder 사용 권장

✅ Architecture

- Controller: 요청/응답 처리만 담당

- Service: 비즈니스 로직 처리

- Repository: DB 접근만 담당

- Entity ↔ DTO 분리 사용

✅ Testing

- @SpringBootTest 지양

- @WebMvcTest, @DataJpaTest 등 단위 테스트 사용

✅ 보안 & 관리

- 민감 정보는 .env 또는 설정 파일로 분리

- SonarLint 등 정적 분석 도구로 코드 점검

**Git 컨벤션:**

✅ Commit 컨벤션
[Jira] [Feat] - 작업내용

FIX : 버그, 오류 해결

	예) [CVW-001] [FIX] - callback error
ADD : Feat 이외의 부수적인 코드 추가

	예) [CVW-001] [ADD] - userService.js
FEAT : 새로운 기능 구현

	예) [CVW-001] [FEAT] - google login
UPDATE : 기능 수정

DEL : 쓸모없는 코드 삭제

	예) [CVW-001] [DEL] - unnecessary import package
DOCS : README나 WIKI 등의 문서 개정

	예) [DOCS] update readme
    고 기존의 코드를 개선하는 리팩토링 시

	예) [CVW-001] [REFACTOR] - MVP architecture to MVVM

CHORE : 그 이외의 잡일/ 버전 코드 수정, 패키지 구조 변경, 파일 이동, 가독성이나 변수명, reformat 등

	예) [CVW-001] [CHORE] - delete unnecessary import package

TEST : 테스트 코드 추가

SECURITY : 보안적인 기능 추가


✅ MR 컨벤션
```md
## 🧾 티켓 링크

## ✏️ 개요
<!-- 변경 사항 및 관련 이슈에 대해 간단하게 작성해주세요. 무엇을 왜 수정했는지 설명해주세요 -->

<!-- Resolves: #이슈번호 -->

## 📌 PR 유형
어떤 변경 사항이 있나요?

- [ ] 새로운 기능 추가
- [ ] 버그 수정
- [ ] CSS 등 사용자 UI 디자인 변경
- [ ] 코드에 영향을 주지 않는 변경사항 (오타, 탭, 변수명 변경 등)
- [ ] 코드 리팩토링
- [ ] 주석 추가 및 수정
- [ ] 문서 수정
- [ ] 테스트 추가 또는 수정
- [ ] 빌드 혹은 패키지 설정 수정
- [ ] 파일/폴더명 수정 또는 삭제

## 🛠 작업 내용
<!-- 작업 사항에 대한 설명을 적어주세요 -->

## 🖼 스크린샷
<!-- 작업물에 대한 스크린샷을 첨부해주세요 -->

## 💬 공유사항 to 리뷰어
<!-- 리뷰어가 중점적으로 봐주었으면 좋겠는 부분이나 논의할 사항 -->

## ✅ PR Checklist
- [ ] 커밋 메시지 컨벤션에 맞게 작성했습니다.
- [ ] 변경 사항에 대한 테스트를 수행했습니다.
```

---

✅ Branch 전략
- main
- release
- develop
    - feature
    - fix