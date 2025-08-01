package com.ssafy.YMHN.domain.member.dto;

import com.ssafy.YMHN.global.exception.ErrorCode;
import com.ssafy.YMHN.global.exception.MemberException;
import lombok.*;

@Builder
@RequiredArgsConstructor
@NoArgsConstructor
@Getter
public class MemberRequestDto {
    private @NonNull String name;
    private @NonNull String email;
    private @NonNull String number;
    private @NonNull String password;

    public void encodePassword(String encodedPassword) {
        if (this.password.equals(encodedPassword)) {
            throw new MemberException(ErrorCode.PASSWORD_ENCODING_REQUIRED);
        }

        this.password = encodedPassword;
    }
}
