cd ./backend || exit

chmod +x ./gradlew
./gradlew clean build -x test

cd ..
docker-compose up -d --build