package com.ssafy.YMHN.global.exception;

public class MemberException extends BaseException {
    
    public MemberException(ErrorCode errorCode) {
        super(errorCode);
    }
    
    public MemberException(ErrorCode errorCode, String message) {
        super(errorCode, message);
    }
    
    public MemberException(ErrorCode errorCode, Throwable cause) {
        super(errorCode, cause);
    }
} 