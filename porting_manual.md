# 예매했냥? (YMHN) 포팅 매뉴얼

## 프로젝트 개요

**"예매했냥?"**은 공연, 콘서트, 페스티벌 등 다양한 문화예술 이벤트에 대한 티켓 예매 일정을 관리하고, 나만의 관람 기록을 정리할 수 있는 서비스입니다.

### 아키텍처
- **Backend**: Spring Boot 3.5.4 (Java 21)
- **Frontend**: React 19 + TypeScript + Vite
- **AI Service**: FastAPI (Python)
- **Crawler Service**: Python + Playwright
- **Database**: MySQL 8.0
- **Cache**: Redis 7.2
- **Storage**: MinIO
- **Container**: Docker + Docker Compose

## 시스템 요구사항

### 최소 요구사항
- **OS**: Windows 10/11, macOS 10.15+, Ubuntu 18.04+
- **CPU**: 4코어 이상
- **RAM**: 8GB 이상
- **Storage**: 20GB 이상의 여유 공간
- **Docker**: 20.10+
- **Docker Compose**: 2.0+

### 권장 사항
- **CPU**: 8코어 이상
- **RAM**: 16GB 이상
- **Storage**: 50GB 이상의 여유 공간

## 설치 및 설정

### 1. 사전 준비사항

#### 1.1 Docker 설치
```bash
# Windows/macOS: Docker Desktop 설치
# Ubuntu: Docker Engine 설치
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER

# Docker Compose 설치
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

#### 1.2 Git 설치
```bash
# Ubuntu
sudo apt update
sudo apt install git

# Windows/macOS: Git for Windows 또는 Homebrew로 설치
```

### 2. 프로젝트 클론

```bash
git clone https://lab.ssafy.com/s13-webmobile2-sub1/S13P11A308
cd S13P11A308
```

### 3. 환경 변수 설정

#### 3.1 Backend 환경 변수
`backend/.env` 파일 생성:
```bash
# Database
DB_HOST=localhost
DB_PORT=3306
DB_NAME=YMHN
DB_USER=a308
DB_PASSWORD=password

# JWT
JWT_SECRET=ThisIsMySuperSecretKeyForJwtWithDACFE822594D9B1931AC582D24445NobodyCanGuessIt
JWT_ACCESS_TOKEN_VALIDITY=360000000
JWT_REFRESH_TOKEN_VALIDITY=604800000

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_DATABASE=0

# MinIO
MINIO_ENDPOINT=http://localhost:9000
MINIO_BUCKET=ymhn-bucket
MINIO_ENDPOINT_PUBLIC=http://localhost:8082
MINIO_ACCESS_KEY=minioadmin
MINIO_SECRET_KEY=minioadmin

# Firebase
FIREBASE_SDK_PATH=firebase-adminsdk.json
FIREBASE_PROJECT_ID=ymhn-615a0
FIREBASE_PRIVATE_KEY_ID=8834993872e47c6f11c605f271ee363fc92c25e9
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-fbsvc@ymhn-615a0.iam.gserviceaccount.com
FIREBASE_CLIENT_ID=104088967932582585339

# OCR Service
OCR_URL=http://localhost:3710
```

#### 3.2 AI Service 환경 변수
`ai/.env` 파일 생성:
```bash
# OpenAI
OPENAI_API_KEY=your_openai_api_key

# MinIO
MINIO_ENDPOINT=http://localhost:9000
MINIO_BUCKET=ymhn-bucket
MINIO_ENDPOINT_PUBLIC=http://localhost:8082
MINIO_ACCESS_KEY=minioadmin
MINIO_SECRET_KEY=minioadmin

# Database
DB_HOST=localhost
DB_PORT=3306
DB_NAME=YMHN
DB_USER=a308
DB_PASSWORD=password
```

#### 3.3 Crawler Service 환경 변수
`crawler/.env` 파일 생성:
```bash
# Database
DB_HOST=localhost
DB_PORT=3306
DB_NAME=YMHN
DB_USER=a308
DB_PASSWORD=password

# MinIO
MINIO_ENDPOINT=http://localhost:9000
MINIO_BUCKET=ymhn-bucket
MINIO_ENDPOINT_PUBLIC=http://localhost:8082
MINIO_ACCESS_KEY=minioadmin
MINIO_SECRET_KEY=minioadmin
```

#### 3.4 Frontend 환경 변수
`frontend/.env` 파일 생성:
```bash
# API
VITE_API_BASE_URL=http://localhost:8000
VITE_AI_SERVICE_URL=http://localhost:3710

# Firebase
VITE_FIREBASE_API_KEY=AIzaSyDRsyABht0T6ZaSQtccZjdijqUxQSUhwgo
VITE_FIREBASE_AUTH_DOMAIN=ymhn-615a0.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=ymhn-615a0
VITE_FIREBASE_STORAGE_BUCKET=ymhn-615a0.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=104088967932582585339
VITE_FIREBASE_APP_ID=1:536852430519:web:328fe443617d5fea529732
```

### 4. Docker Compose 실행

```bash
# 모든 서비스 빌드 및 실행
docker-compose up --build -d

# 로그 확인
docker-compose logs -f

# 특정 서비스 로그 확인
docker-compose logs -f backend-service
```

## 서비스 실행 및 확인

### 1. 서비스 상태 확인
```bash
docker-compose ps
```

### 2. 각 서비스 접속 정보
- **Backend API**: http://localhost:8000
- **Frontend**: http://localhost:3000 (개발 모드)
- **AI Service**: http://localhost:3710
- **MinIO Console**: http://localhost:8082
- **MySQL**: localhost:3306
- **Redis**: localhost:6379

### 3. 데이터베이스 초기화
```bash
# MySQL 컨테이너 접속
docker exec -it mysql mysql -u root -p

# 데이터베이스 생성
CREATE DATABASE ymhn CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

# 사용자 생성 및 권한 부여
CREATE USER 'ymhn_user'@'%' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON ymhn.* TO 'ymhn_user'@'%';
FLUSH PRIVILEGES;
```

## 개발 환경 설정

### 1. Backend 개발 환경

#### 1.1 Java 21 설치
```bash
# Ubuntu
sudo apt update
sudo apt install openjdk-21-jdk

# macOS
brew install openjdk@21

# Windows: Oracle JDK 21 다운로드
```

#### 1.2 IDE 설정
- **IntelliJ IDEA** 또는 **Eclipse** 사용 권장
- **Spring Boot DevTools** 플러그인 설치
- **Lombok** 플러그인 설치

#### 1.3 로컬 실행
```bash
cd backend
./gradlew bootRun
```

### 2. Frontend 개발 환경

#### 2.1 Node.js 설치
```bash
# Ubuntu
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# macOS
brew install node

# Windows: Node.js 공식 사이트에서 다운로드
```

#### 2.2 의존성 설치 및 실행
```bash
cd frontend
npm install
npm run dev
```

### 3. AI Service 개발 환경

#### 3.1 Python 3.9+ 설치
```bash
# Ubuntu
sudo apt update
sudo apt install python3 python3-pip python3-venv

# macOS
brew install python3

# Windows: Python 공식 사이트에서 다운로드
```

#### 3.2 가상환경 설정 및 실행
```bash
cd ai
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 3710
```

### 4. Crawler Service 개발 환경

#### 4.1 Python 의존성 설치
```bash
cd crawler
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Playwright 브라우저 설치
playwright install
```

## 데이터베이스 스키마

### 주요 테이블 구조
- **Member**: 사용자 정보
- **Performance**: 공연 정보
- **Schedule**: 일정 관리
- **Ticket**: 티켓 정보
- **Cast**: 출연진 정보
- **Notification**: 알림 정보

## API 문서

### Backend API
- **Swagger UI**: http://localhost:8000/swagger-ui.html
- **API Endpoints**:
  - `/api/auth/*`: 인증 관련
  - `/api/members/*`: 회원 관리
  - `/api/performances/*`: 공연 정보
  - `/api/schedules/*`: 일정 관리
  - `/api/tickets/*`: 티켓 관리

### AI Service API
- **Swagger UI**: http://localhost:3710/docs
- **API Endpoints**:
  - `/ocr/casting`: 캐스팅 OCR
  - `/ocr/image`: 이미지 OCR
  - `/ocr/receipt`: 영수증 OCR

## 테스트

### 1. Backend 테스트
```bash
cd backend
./gradlew test
```

### 2. Frontend 테스트
```bash
cd frontend
npm run test
```

### 3. 통합 테스트
```bash
# 모든 서비스가 실행된 상태에서
docker-compose exec backend-service ./gradlew test
```

## 문제 해결

### 1. 일반적인 문제들

#### 1.1 포트 충돌
```bash
# 포트 사용 중인 프로세스 확인
netstat -tulpn | grep :8000

# 프로세스 종료
sudo kill -9 <PID>
```

#### 1.2 Docker 컨테이너 문제
```bash
# 컨테이너 재시작
docker-compose restart

# 컨테이너 재빌드
docker-compose down
docker-compose up --build -d
```

#### 1.3 데이터베이스 연결 문제
```bash
# MySQL 컨테이너 상태 확인
docker-compose logs mysql

# MySQL 재시작
docker-compose restart mysql
```

### 2. 로그 확인
```bash
# 전체 로그
docker-compose logs

# 특정 서비스 로그
docker-compose logs backend-service

# 실시간 로그
docker-compose logs -f
```

## 배포 가이드

### 1. 프로덕션 환경 변수 설정
- 민감한 정보는 환경 변수로 관리
- HTTPS 설정
- 로깅 레벨 조정

### 2. Docker 이미지 빌드
```bash
# 프로덕션용 이미지 빌드
docker build -t ymhn-backend:prod ./backend
docker build -t ymhn-frontend:prod ./frontend
docker build -t ymhn-ai:prod ./ai
docker build -t ymhn-crawler:prod ./crawler
```

### 3. 배포 스크립트
```bash
#!/bin/bash
# deploy.sh
docker-compose -f docker-compose.prod.yml up -d
```

## 보안 고려사항

### 1. 환경 변수 관리
- `.env` 파일을 `.gitignore`에 추가
- 프로덕션 환경에서는 시크릿 관리 시스템 사용

### 2. 네트워크 보안
- 방화벽 설정
- 필요한 포트만 개방
- VPN 또는 프라이빗 네트워크 사용

### 3. 데이터베이스 보안
- 강력한 비밀번호 사용
- 데이터베이스 접근 제한
- 정기적인 백업

## 추가 리소스

### 1. 공식 문서
- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [React Documentation](https://react.dev/)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Docker Documentation](https://docs.docker.com/)

### 2. 개발 도구
- **API 테스트**: Postman, Insomnia
- **데이터베이스 관리**: MySQL Workbench, DBeaver
- **Redis 관리**: RedisInsight

## 지원 및 문의

프로젝트 관련 문의사항이나 기술 지원이 필요한 경우:
- **이슈 트래커**: GitHub Issues
- **문서**: 프로젝트 Wiki
- **팀 연락처**: 프로젝트 README 참조

---

이 포팅 매뉴얼을 따라하면 "예매했냥?" 프로젝트를 성공적으로 설치하고 실행할 수 있습니다. 문제가 발생하면 위의 문제 해결 섹션을 참조하거나 팀원에게 문의하세요.
