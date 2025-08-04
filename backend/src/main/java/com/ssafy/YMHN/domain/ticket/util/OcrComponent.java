package com.ssafy.YMHN.domain.ticket.util;

import com.ssafy.YMHN.domain.ticket.dto.TicketOCRResponseDto;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

@RequiredArgsConstructor
@Component
public class OcrComponent {
    private final WebClient webClient;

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

}
