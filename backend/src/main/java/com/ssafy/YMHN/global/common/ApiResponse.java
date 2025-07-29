package com.ssafy.YMHN.global.common;

import com.ssafy.YMHN.global.exception.ErrorCode;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ApiResponse<T> {
    private String status;
    private String code;
    private String message;
    private T result;

    public static <T> ApiResponse<T> success(T result) {
        return ApiResponse.<T>builder()
                .status("SUCCESS")
                .code("200")
                .message("요청이 성공적으로 처리되었습니다.")
                .result(result)
                .build();
    }

    public static <T> ApiResponse<T> success(String message, T result) {
        return ApiResponse.<T>builder()
                .status("SUCCESS")
                .code("200")
                .message(message)
                .result(result)
                .build();
    }

    // **새로 추가 : ErrorCode를 인자로 받아 code와 message를 설정**
    public static <T> ApiResponse<T> success(ErrorCode errorCode, T result) {
        return ApiResponse.<T>builder()
                .status(String.valueOf(errorCode.getHttpStatus()))
                .code(errorCode.getCode()) // ErrorCode에서 code 가져오기 (예: "1000")
                .message(errorCode.getMessage()) // ErrorCode에서 message 가져오기 (예: "로그인에 성공하였습니다.")
                .result(result)
                .build();
    }

    public static <T> ApiResponse<T> error(String code, String message) {
        return ApiResponse.<T>builder()
                .status("ERROR")
                .code(code)
                .message(message)
                .result(null)
                .build();
    }

    // **새로 추가할 메서드: ErrorCode를 직접 인자로 받아 에러 응답을 생성**
    // GlobalExceptionHandler에서 모든 에러 응답의 result가 null이므로, T를 Void로 명시하거나 Object로 유연하게 처리
    public static ApiResponse<Object> error(ErrorCode errorCode) { // T result를 받지 않고, result는 null로 고정
        return ApiResponse.builder() // <Object>는 추론되므로 생략 가능
                .status(String.valueOf(errorCode.getHttpStatus()))
                .code(errorCode.getCode())
                .message(errorCode.getMessage())
                .result(null)
                .build();
    }
} 