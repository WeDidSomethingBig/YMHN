# Builder stage
FROM mcr.microsoft.com/playwright/python:v1.44.0-jammy as builder

WORKDIR /app

COPY requirements.txt ./
RUN pip install --upgrade pip && pip install -r requirements.txt

# playwright install은 브라우저 다운로드만 수행하므로, 이 시점에서 캐시가 생성됨
RUN playwright install --with-deps

# Final stage
FROM python:3.10-slim

# 필수 시스템 패키지 설치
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

COPY . /app

# 파이썬 패키지 설치
RUN pip install --upgrade pip && pip install -r requirements.txt

# playwright 브라우저 캐시 복사
COPY --from=builder /root/.cache/ms-playwright /root/.cache/ms-playwright
ENV PLAYWRIGHT_BROWSERS_PATH=/root/.cache/ms-playwright

CMD ["tail", "-f", "/dev/null"]
