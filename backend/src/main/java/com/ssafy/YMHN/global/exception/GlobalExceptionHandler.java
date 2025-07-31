package com.ssafy.YMHN.global.exception;

import com.ssafy.YMHN.global.common.ApiResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindException;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

import javax.naming.AuthenticationException;
import java.nio.file.AccessDeniedException;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

    /**
     * BaseException 처리
     */
    @ExceptionHandler(BaseException.class)
    protected ResponseEntity<ApiResponse<Object>> handleBaseException(BaseException e) {
        log.error("BaseException: {}", e.getMessage());
        ErrorCode errorCode = e.getErrorCode();
        
        ApiResponse<Object> response = ApiResponse.error(
            errorCode.getCode(),
            errorCode.getMessage()
        );
        
        return ResponseEntity.status(errorCode.getHttpStatus()).body(response);
    }

    /**
     * @Valid 검증 실패 시 발생하는 예외 처리
     */
    @ExceptionHandler(MethodArgumentNotValidException.class)
    protected ResponseEntity<ApiResponse<Object>> handleMethodArgumentNotValidException(MethodArgumentNotValidException e) {
        log.error("MethodArgumentNotValidException: {}", e.getMessage());
        
        String errorMessage = e.getBindingResult().getFieldError() != null 
            ? e.getBindingResult().getFieldError().getDefaultMessage() 
            : "입력값 검증에 실패했습니다.";
        
        ApiResponse<Object> response = ApiResponse.error(
            ErrorCode.INVALID_INPUT_VALUE.getCode(),
            ErrorCode.INVALID_INPUT_VALUE.getMessage() + ": " + errorMessage
        );
        
        return ResponseEntity.status(ErrorCode.INVALID_INPUT_VALUE.getHttpStatus()).body(response);
    }

    /**
     * @ModelAttribute 바인딩 실패 시 발생하는 예외 처리
     */
    @ExceptionHandler(BindException.class)
    protected ResponseEntity<ApiResponse<Object>> handleBindException(BindException e) {
        log.error("BindException: {}", e.getMessage());
        
        String errorMessage = e.getBindingResult().getFieldError() != null 
            ? e.getBindingResult().getFieldError().getDefaultMessage() 
            : "입력값 바인딩에 실패했습니다.";
        
        ApiResponse<Object> response = ApiResponse.error(
            ErrorCode.INVALID_INPUT_VALUE.getCode(),
            ErrorCode.INVALID_INPUT_VALUE.getMessage() + ": " + errorMessage
        );
        
        return ResponseEntity.status(ErrorCode.INVALID_INPUT_VALUE.getHttpStatus()).body(response);
    }

    /**
     * enum type 일치하지 않아 binding 못할 경우 발생하는 예외 처리
     */
    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    protected ResponseEntity<ApiResponse<Object>> handleMethodArgumentTypeMismatchException(MethodArgumentTypeMismatchException e) {
        log.error("MethodArgumentTypeMismatchException: {}", e.getMessage());
        
        ApiResponse<Object> response = ApiResponse.error(
            ErrorCode.INVALID_TYPE_VALUE.getCode(),
            ErrorCode.INVALID_TYPE_VALUE.getMessage() + ": " + e.getName()
        );
        
        return ResponseEntity.status(ErrorCode.INVALID_TYPE_VALUE.getHttpStatus()).body(response);
    }

    /**
     * 지원하지 않은 HTTP method 호출 시 발생하는 예외 처리
     */
    @ExceptionHandler(HttpRequestMethodNotSupportedException.class)
    protected ResponseEntity<ApiResponse<Object>> handleHttpRequestMethodNotSupportedException(HttpRequestMethodNotSupportedException e) {
        log.error("HttpRequestMethodNotSupportedException: {}", e.getMessage());
        
        ApiResponse<Object> response = ApiResponse.error(
            ErrorCode.METHOD_NOT_ALLOWED.getCode(),
            ErrorCode.METHOD_NOT_ALLOWED.getMessage() + ": " + e.getMethod()
        );
        
        return ResponseEntity.status(ErrorCode.METHOD_NOT_ALLOWED.getHttpStatus()).body(response);
    }

    /**
     * Authentication 객체가 필요한 권한을 보유하지 않은 경우 발생하는 예외 처리
     */
    @ExceptionHandler(AccessDeniedException.class)
    protected ResponseEntity<ApiResponse<Object>> handleAccessDeniedException(AccessDeniedException e) {
        log.error("AccessDeniedException: {}", e.getMessage());
        
        ApiResponse<Object> response = ApiResponse.error(
            ErrorCode.HANDLE_ACCESS_DENIED.getCode(),
            ErrorCode.HANDLE_ACCESS_DENIED.getMessage()
        );
        
        return ResponseEntity.status(ErrorCode.HANDLE_ACCESS_DENIED.getHttpStatus()).body(response);
    }

    /**
     * Authentication 객체가 필요한 권한을 보유하지 않은 경우 발생하는 예외 처리
     */
    @ExceptionHandler(AuthenticationException.class)
    protected ResponseEntity<ApiResponse<Object>> handleAuthenticationException(AuthenticationException e) {
        log.error("AuthenticationException: {}", e.getMessage());
        
        ApiResponse<Object> response = ApiResponse.error(
            ErrorCode.UNAUTHORIZED.getCode(),
            ErrorCode.UNAUTHORIZED.getMessage()
        );
        
        return ResponseEntity.status(ErrorCode.UNAUTHORIZED.getHttpStatus()).body(response);
    }

    /**
     * 티켓 기능 관련 에러 처리
     */
    @ExceptionHandler(TicketException.class)
    protected ResponseEntity<ApiResponse<Object>> handleTicketException(TicketException e) {
        log.error("Ticket Exception: {}", e.getMessage());

        ErrorCode errorCode = e.getErrorCode();
        ApiResponse<Object> response = ApiResponse.error(errorCode);

        return ResponseEntity.status(errorCode.getHttpStatus()).body(response);
    }

    /**
     * 그 외 모든 예외 처리
     */
    @ExceptionHandler(Exception.class)
    protected ResponseEntity<ApiResponse<Object>> handleException(Exception e) {
        log.error("Exception: {}", e.getMessage(), e);
        
        ApiResponse<Object> response = ApiResponse.error(
            ErrorCode.INTERNAL_SERVER_ERROR.getCode(),
            ErrorCode.INTERNAL_SERVER_ERROR.getMessage()
        );
        
        return ResponseEntity.status(ErrorCode.INTERNAL_SERVER_ERROR.getHttpStatus()).body(response);
    }
} 