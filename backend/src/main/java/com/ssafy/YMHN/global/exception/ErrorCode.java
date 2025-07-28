package com.ssafy.YMHN.global.exception;

import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;

@Getter
@RequiredArgsConstructor
public enum ErrorCode {
    // 공통 에러
    INVALID_INPUT_VALUE(HttpStatus.BAD_REQUEST, "C001", "잘못된 입력값입니다."),
    METHOD_NOT_ALLOWED(HttpStatus.METHOD_NOT_ALLOWED, "C002", "지원하지 않는 HTTP 메서드입니다."),
    INTERNAL_SERVER_ERROR(HttpStatus.INTERNAL_SERVER_ERROR, "C003", "서버 내부 오류가 발생했습니다."),
    INVALID_TYPE_VALUE(HttpStatus.BAD_REQUEST, "C004", "잘못된 타입의 값입니다."),
    HANDLE_ACCESS_DENIED(HttpStatus.FORBIDDEN, "C005", "접근이 거부되었습니다."),
    
    // 인증/인가 관련 에러
    UNAUTHORIZED(HttpStatus.UNAUTHORIZED, "A001", "인증이 필요합니다."),
    FORBIDDEN(HttpStatus.FORBIDDEN, "A002", "권한이 없습니다."),
    
    // 회원 관련 에러
    MEMBER_NOT_FOUND(HttpStatus.NOT_FOUND, "M001", "회원을 찾을 수 없습니다."),
    DUPLICATE_MEMBER(HttpStatus.CONFLICT, "M002", "이미 존재하는 회원입니다."),
    INVALID_PASSWORD(HttpStatus.BAD_REQUEST, "M003", "잘못된 비밀번호입니다."),
    
    // 공연 관련 에러
    PERFORMANCE_NOT_FOUND(HttpStatus.NOT_FOUND, "P001", "공연을 찾을 수 없습니다."),
    PERFORMANCE_ALREADY_EXISTS(HttpStatus.CONFLICT, "P002", "이미 존재하는 공연입니다."),
    
    // 예매 관련 에러
    TICKET_NOT_FOUND(HttpStatus.NOT_FOUND, "T001", "티켓을 찾을 수 없습니다."),
    TICKET_ALREADY_BOOKED(HttpStatus.CONFLICT, "T002", "이미 예매된 좌석입니다."),
    TICKET_SOLD_OUT(HttpStatus.CONFLICT, "T003", "매진된 공연입니다."),
    INVALID_TICKETING_TIME(HttpStatus.BAD_REQUEST, "T004", "예매 시간이 아닙니다."),
    
    // 일정 관련 에러
    SCHEDULE_NOT_FOUND(HttpStatus.NOT_FOUND, "S001", "일정을 찾을 수 없습니다."),
    SCHEDULE_CONFLICT(HttpStatus.CONFLICT, "S002", "일정이 겹칩니다."),
    
    // 파일 관련 에러
    FILE_NOT_FOUND(HttpStatus.NOT_FOUND, "F001", "파일을 찾을 수 없습니다."),
    FILE_UPLOAD_FAILED(HttpStatus.INTERNAL_SERVER_ERROR, "F002", "파일 업로드에 실패했습니다."),
    INVALID_FILE_TYPE(HttpStatus.BAD_REQUEST, "F003", "지원하지 않는 파일 형식입니다.");

    private final HttpStatus httpStatus;
    private final String code;
    private final String message;
} 