FROM eclipse-temurin:21-jdk-jammy
WORKDIR /app
COPY ./build/libs/*.jar app.jar
EXPOSE 8000
ENTRYPOINT ["java", "-Duser.language=ko", "-Duser.contry=KR", "-jar", "app.jar"]
