FROM mcr.microsoft.com/playwright/python:v1.44.0-jammy as builder

# 이 스테이지에서 필요한 라이브러리 설치
WORKDIR /app
COPY requirements.txt .
RUN pip install --upgrade pip \
    && pip install -r requirements.txt

FROM python:3.10-slim

# 필수 시스템 라이브러리 설치
RUN apt-get update && apt-get install -y \
    curl \
    libnss3 \
    libatk-bridge2.0-0 \
    libgtk-3-0 \
    libxss1 \
    libasound2 \
    libxshmfence1 \
    libgbm1 \
    libu2f-udev \
    libx11-xcb1 \
    fonts-noto-color-emoji \
    && apt-get clean && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# 소스 복사
COPY . /app

# pip 설치
COPY --from=builder /usr/local/lib/python3.10/site-packages /usr/local/lib/python3.10/site-packages
COPY --from=builder /usr/local/bin /usr/local/bin

# playwright 브라우저 경로 설정
ENV PLAYWRIGHT_BROWSERS_PATH=/ms-playwright

# 필요한 playwright 브라우저 디렉토리 복사
COPY --from=builder /ms-playwright /ms-playwright

CMD ["tail", "-f", "/dev/null"]
