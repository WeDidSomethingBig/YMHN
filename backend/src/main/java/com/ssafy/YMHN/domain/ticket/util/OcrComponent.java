package com.ssafy.YMHN.domain.ticket.util;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.ssafy.YMHN.domain.ticket.dto.TicketOCRResponseDto;
import com.ssafy.YMHN.domain.ticketing.dto.CastingOCRResponseDto;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

@RequiredArgsConstructor
@Component
public class OcrComponent {
    private final WebClient webClient;
    private final ObjectMapper objectMapper;

    public TicketOCRResponseDto callReceiptOcr(String s3Key) {
        try {
            return webClient.get()
                    .uri(uriBuilder -> uriBuilder
                            .path("/ocr/receipt/")
                            .queryParam("object_name", s3Key)
                            .build())
                    .retrieve()
                    .bodyToMono(TicketOCRResponseDto.class)
                    .block();
        } catch (Exception e) {
            throw new RuntimeException("OCR 실패: " + e.getMessage(), e);
        }
    }

    public CastingOCRResponseDto callCastingOcr(String s3Key) {
        try {
            String responseBody = webClient.get()
                    .uri(uriBuilder -> uriBuilder
                            .path("/ocr/casting/")
                            .queryParam("object_name", s3Key)
                            .build())
                    .retrieve()
                    .bodyToMono(String.class)
                    .block();

            String innerJson = objectMapper.readValue(responseBody, String.class);
            return objectMapper.readValue(innerJson, CastingOCRResponseDto.class);
        } catch (Exception e) {
            throw new RuntimeException("OCR 실패: " + e.getMessage(), e);
        }
    }

}
