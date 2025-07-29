package com.ssafy.YMHN.auth.dto;

import lombok.Getter;
import lombok.NoArgsConstructor;
import jakarta.validation.constraints.Email; // 이메일 형식 검증을 위해 추가
import jakarta.validation.constraints.NotBlank; // 빈 값 검증을 위해 추가

@Getter
@NoArgsConstructor
public class LoginRequestDto {
    @NotBlank(message = "이메일은 필수 입력 값입니다.") // null, "", " " 모두 허용하지 않음
    @Email(message = "유효하지 않은 이메일 형식입니다.") // 이메일 형식(@ 포함) 검증
    private String email;

    @NotBlank(message = "비밀번호는 필수 입력 값입니다.")
    private String password;

    public String getEmail() {
        return email;
    }

    public String getPassword() {
        return password;
    }
}
