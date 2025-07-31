package com.ssafy.YMHN.global.exception;

public class TicketException extends BaseException {

    public TicketException(ErrorCode errorCode) {
        super(errorCode);
    }

    public TicketException(ErrorCode errorCode, String message) {
        super(errorCode, message);
    }

    public TicketException(ErrorCode errorCode, Throwable cause) {
        super(errorCode, cause);
    }
}
