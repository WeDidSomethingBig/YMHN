package com.ssafy.YMHN.domain.ticket.util;

import java.util.UUID;

public class S3Util {

    // 파일의 확장자명 반환, 확장자명이 없다면 빈 문자열 반환
    public static String getExtension(String fileName) {
        int dotIndex = fileName.lastIndexOf('.');
        return (dotIndex != -1) ? fileName.substring(dotIndex) : "";

    }

    public static String generateFileKey(String fileName) {
        String uuid = UUID.randomUUID().toString();
        String extension = getExtension(fileName);

        return uuid + extension;
    }
}
