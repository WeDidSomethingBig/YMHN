package com.ssafy.YMHN.auth;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class PasswordEncoderTest {
    public static void main(String[] args) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

        String rawPassword = "password1234"; // **원하는 테스트 비밀번호를 여기에 입력.**
        String encodedPassword = encoder.encode(rawPassword);

        System.out.println("------------------------------------------");
        System.out.println("암호화된 비밀번호: " + encodedPassword);
        System.out.println("------------------------------------------");
        System.out.println("이 값을 MySQL DB의 'password' 컬럼에 INSERT 하세요.");
    }
}
