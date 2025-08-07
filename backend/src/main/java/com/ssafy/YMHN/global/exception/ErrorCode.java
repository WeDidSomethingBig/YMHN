package com.ssafy.YMHN.global.exception;

import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;

@Getter
@RequiredArgsConstructor
public enum ErrorCode {
    // 정상응답 (1000번대)
    SUCCESS(HttpStatus.OK, "1000", "조회에 성공했습니다."),
    CREATED(HttpStatus.CREATED, "1000", "생성되었습니다."),
    UPDATED(HttpStatus.OK, "1000", "수정되었습니다."),
    DELETED(HttpStatus.NO_CONTENT, "1000", "삭제되었습니다."),

    // 좋아요 관련 성공 응답
    LIKE_REGISTERED(HttpStatus.CREATED, "1000", "좋아요 등록 성공"),
    LIKE_DELETED(HttpStatus.OK, "1000", "좋아요 삭제 성공"),

    // 회원 관련 성공 응답
    SIGNUP_SUCCESS(HttpStatus.CREATED, "1000", "회원가입에 성공하였습니다."),
    LOGIN_SUCCESS(HttpStatus.CREATED, "1000", "로그인에 성공하였습니다."),
    TOKEN_REFRESH_SUCCESS(HttpStatus.CREATED, "1000", "토큰 재발급에 성공했습니다."),
    MEMBER_UPDATE_SUCCESS(HttpStatus.NO_CONTENT, "1000", "내 정보 수정에 성공하였습니다."),
    MEMBER_INFO_SUCCESS(HttpStatus.OK, "1000", "내 정보 조회에 성공하였습니다."),
    EMAIL_AVAILABLE(HttpStatus.OK, "1000", "사용 가능한 이메일입니다."),
    EMAIL_UNAVAILABLE(HttpStatus.OK, "1000", "사용 불가능한 이메일입니다."),

    // 티켓 관련 성공 응답
    TICKET_REGISTER_REQUEST(HttpStatus.CREATED, "1000", "티켓 등록 요청"),
    TICKET_UPDATE_SUCCESS(HttpStatus.NO_CONTENT, "1000", "티켓 수정에 성공하였습니다."),
    TICKET_DELETE_SUCCESS(HttpStatus.NO_CONTENT, "1000", "티켓 삭제에 성공하였습니다."),
    WISHLIST_REGISTER_SUCCESS(HttpStatus.CREATED, "1000", "예매 예정 등록에 성공했습니다."),
    WISHLIST_DELETE_SUCCESS(HttpStatus.NO_CONTENT, "1000", "예매 예정 삭제에 성공했습니다."),

    // 일정 관련 성공 응답
    SCHEDULE_ADD_SUCCESS(HttpStatus.CREATED, "1000", "일정 추가에 성공하였습니다."),
    SCHEDULE_DELETE_SUCCESS(HttpStatus.NO_CONTENT, "1000", "일정 삭제에 성공하였습니다."),
    SCHEDULE_UPDATE_SUCCESS(HttpStatus.NO_CONTENT, "1000", "일정 수정에 성공하였습니다."),
    SCHEDULE_READ_SUCCESS(HttpStatus.OK, "1000", "일정 조회에 성공하였습니다."),

    // 티켓팅 기능 에러 (2000번대)
    ROUND_NOT_FOUND(HttpStatus.NOT_FOUND, "2001", "존재하지 않는 회차입니다."),

    // 공연 기능 에러 (3000번대)
    INVALID_PAGE_REQUEST(HttpStatus.BAD_REQUEST, "3001", "잘못된 페이지 요청입니다."),
    RECOMMENDED_PERFORMANCE_NOT_FOUND(HttpStatus.NOT_FOUND, "3002", "추천 공연이 등록되지 않았습니다."),
    PERFORMANCE_NOT_FOUND(HttpStatus.NOT_FOUND, "3003", "존재하지 않는 공연입니다."),
    PERFORMANCE_ALREADY_EXISTS(HttpStatus.CONFLICT, "3004", "이미 등록된 공연입니다."),
    PERFORMANCE_UNAUTHORIZED(HttpStatus.UNAUTHORIZED, "3006", "인증이 필요한 서비스입니다."),
    PERFORMANCE_LIKE_NOT_FOUND(HttpStatus.CONFLICT, "3007", "좋아요를 누르지 않은 공연입니다."),
    PERFORMANCE_FORBIDDEN(HttpStatus.UNAUTHORIZED, "3009", "인증이 필요한 서비스입니다."),

    // 인증/회원 에러 (4000번대)
    INVALID_INPUT_VALUE(HttpStatus.BAD_REQUEST, "4001", "유효하지 않은 입력값입니다."),
    DUPLICATE_EMAIL(HttpStatus.CONFLICT, "4002", "이미 존재하는 이메일입니다."),
    INVALID_EMAIL(HttpStatus.BAD_REQUEST, "4003", "유효하지 않은 이메일입니다."),
    LOGIN_FAILED(HttpStatus.FORBIDDEN, "4004", "로그인에 실패하였습니다."),
    REFRESH_TOKEN_EXPIRED(HttpStatus.FORBIDDEN, "4007", "리프레시 토큰이 만료되었습니다."),
    INVALID_INPUT(HttpStatus.BAD_REQUEST, "4008", "잘못된 입력입니다."),
    PASSWORD_ENCODING_REQUIRED(HttpStatus.BAD_REQUEST, "4009", "비밀번호 암호화가 필요합니다."),
    INSECURE_PASSWORD(HttpStatus.BAD_REQUEST, "4010", "비밀번호는 8글자 이상이어야 합니다."),

    // 티켓 에러 (5000번대)
    WISHLIST_ALREADY_EXISTS(HttpStatus.CONFLICT, "5001", "이미 위시리스트에 등록된 회차입니다."),
    PERFORMANCE_NOT_FOUND_FOR_WISHLIST(HttpStatus.NOT_FOUND, "5002", "존재하지 않는 공연입니다."),
    WISHLIST_NOT_FOUND(HttpStatus.CONFLICT, "5003", "위시리스트에 존재하지 않는 회차입니다."),
    TICKET_IMAGE_NOT_FOUND(HttpStatus.BAD_REQUEST, "5004", "티켓 이미지가 존재하지 않습니다."),
    TICKET_NOT_FOUND(HttpStatus.NOT_FOUND, "5005", "존재하지 않는 티켓입니다."),
    INVALID_TICKET_INPUT(HttpStatus.BAD_REQUEST, "5006", "입력값이 유효하지 않습니다."),
    INVALID_CONTENT_TYPE(HttpStatus.BAD_REQUEST, "5007", "유효하지 않은 파일입니다."),
    FILE_TOO_LARGE(HttpStatus.BAD_REQUEST, "5008", "10MB 이상의 사진입니다."),

    // 일정 에러 (6000번대)
    MISSING_REQUIRED_FIELD(HttpStatus.BAD_REQUEST, "6001", "필수 필드가 누락되었습니다."),
    SCHEDULE_NOT_FOUND(HttpStatus.NOT_FOUND, "6003", "존재하지 않는 일정입니다."),
    SCHEDULE_DELETE_FAILED(HttpStatus.BAD_REQUEST, "6004", "일정 삭제에 실패하였습니다."),

    // 서버 에러 (9000번대)
    INTERNAL_SERVER_ERROR(HttpStatus.INTERNAL_SERVER_ERROR, "9000", "내부 서버 에러입니다."),

    // 기타 에러 (8000번대)
    INVALID_TYPE_VALUE(HttpStatus.BAD_REQUEST, "8001", "잘못된 타입의 값입니다."),
    METHOD_NOT_ALLOWED(HttpStatus.METHOD_NOT_ALLOWED, "8002", "지원하지 않는 HTTP 메서드입니다."),
    HANDLE_ACCESS_DENIED(HttpStatus.FORBIDDEN, "8003", "접근이 거부되었습니다."),
    UNAUTHORIZED(HttpStatus.UNAUTHORIZED, "8004", "인증이 필요합니다.");

    private final HttpStatus httpStatus;
    private final String code;
    private final String message;
} 