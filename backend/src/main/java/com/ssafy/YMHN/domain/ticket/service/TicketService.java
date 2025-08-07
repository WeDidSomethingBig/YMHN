package com.ssafy.YMHN.domain.ticket.service;

import com.ssafy.YMHN.domain.member.entity.Member;
import com.ssafy.YMHN.domain.performance.entity.Session;
import com.ssafy.YMHN.domain.performance.repository.PerformanceSessionRepository;
import com.ssafy.YMHN.domain.ticket.dto.*;
import com.ssafy.YMHN.domain.ticket.entity.Ticket;
import com.ssafy.YMHN.domain.ticket.repository.TicketRepository;
import com.ssafy.YMHN.domain.ticket.util.OcrComponent;
import com.ssafy.YMHN.domain.ticket.util.S3Util;
import com.ssafy.YMHN.global.exception.BaseException;
import com.ssafy.YMHN.global.exception.ErrorCode;
import com.ssafy.YMHN.global.exception.PerformanceException;
import com.ssafy.YMHN.global.exception.TicketException;
import com.ssafy.YMHN.global.service.S3Service;
import jakarta.transaction.Transactional;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TicketService {
    private final S3Service s3Service;
    private final OcrComponent ocrComponent;
    private final TicketRepository ticketRepository;
    private final PerformanceSessionRepository sessionRepository;

    private static final long MAX_FILE_SIZE = 10 * 1024 * 1024;

    @Transactional
    public TicketRegisterResultResponseDto ocrTickets(List<MultipartFile> receipts, Member member) {
        if (receipts == null || receipts.isEmpty()) {
            throw new TicketException(ErrorCode.TICKET_IMAGE_NOT_FOUND);
        }

        TicketRegisterResultResponseDto responseDto = new TicketRegisterResultResponseDto();

        for (MultipartFile receipt : receipts) {
            try {
                if (!receipt.getContentType().startsWith("image/")) {
                    throw new TicketException(ErrorCode.INVALID_CONTENT_TYPE);
                }

                if (receipt.getSize() > MAX_FILE_SIZE) {
                    throw new TicketException(ErrorCode.FILE_TOO_LARGE);
                }

                // UUID 파일 이름 생성
                String s3key = S3Util.generateFileKey(receipt.getOriginalFilename());

                // minio 업로드
                s3Service.uploadObject(receipt, s3key);

                // ocr 서버 호출
                TicketOCRResponseDto ocrResponseDto = ocrComponent.callReceiptOcr(s3key);

                // 티켓에 해당하는 회차 검색
                Session session = sessionRepository.findFirstByPerformance_NameContainingAndDatetime(ocrResponseDto.getTitle(), ocrResponseDto.getDatetime())
                        .orElseThrow(() -> new PerformanceException(ErrorCode.PERFORMANCE_NOT_FOUND));

                // 티켓 저장
                Ticket ticket = Ticket.of(ocrResponseDto, s3Service.generatePresignedUrl(s3key), member, session);

                // 성공 리스트에 추가
                responseDto.addSuccessTicket(ticket);
            } catch (Exception e) {
                // 실패 리스트에 추가
                responseDto.addFailureTicket(receipt.getOriginalFilename(), e.getMessage());
            }
        }

        return responseDto;
    }

    @Transactional
    public TicketRegisterResultResponseDto registerTickets(List<MultipartFile> receipts, Member member) {
        if (receipts == null || receipts.isEmpty()) {
            throw new TicketException(ErrorCode.TICKET_IMAGE_NOT_FOUND);
        }

        TicketRegisterResultResponseDto responseDto = new TicketRegisterResultResponseDto();

        for (MultipartFile receipt : receipts) {
            try {
                if (!receipt.getContentType().startsWith("image/")) {
                    throw new TicketException(ErrorCode.INVALID_CONTENT_TYPE);
                }

                if (receipt.getSize() > MAX_FILE_SIZE) {
                    throw new TicketException(ErrorCode.FILE_TOO_LARGE);
                }

                // UUID 파일 이름 생성
                String s3key = S3Util.generateFileKey(receipt.getOriginalFilename());

                // minio 업로드
                s3Service.uploadObject(receipt, s3key);

                // ocr 서버 호출
                TicketOCRResponseDto ocrResponseDto = ocrComponent.callReceiptOcr(s3key);

                // 티켓에 해당하는 회차 검색
                Session session = sessionRepository.findFirstByPerformance_NameContainingAndDatetime(ocrResponseDto.getTitle(), ocrResponseDto.getDatetime())
                        .orElseThrow(() -> new PerformanceException(ErrorCode.PERFORMANCE_NOT_FOUND));

                // 티켓 저장
                Ticket ticket = Ticket.of(ocrResponseDto, s3Service.generatePresignedUrl(s3key), member, session);
                ticketRepository.save(ticket);

                // 성공 리스트에 추가
                responseDto.addSuccessTicket(ticket);
            } catch (Exception e) {
                // 실패 리스트에 추가
                responseDto.addFailureTicket(receipt.getOriginalFilename(), e.getMessage());
            }
        }

        return responseDto;
    }

    public List<TicketResponseDto> getMyTickets(Member member) {
        List<Ticket> ownedTicketList = ticketRepository.findAllByMember(member);

        List<TicketResponseDto> ticketResponseDtoList = new ArrayList<>();
        for (Ticket ticket : ownedTicketList) {
            ticketResponseDtoList.add(TicketResponseDto.of(ticket));
        }

        return ticketResponseDtoList;
    }

    public TicketDetailResponseDto getTicketDetails(Long ticketId, Member member) {
        Ticket ticket = ticketRepository.findByIdAndMember(ticketId, member)
                .orElseThrow(() -> new TicketException(ErrorCode.TICKET_NOT_FOUND));

        return TicketDetailResponseDto.of(ticket);
    }

    // 티켓 수정
    @Transactional
    public void updateTicket(Long memberId, Long ticketId, UpdateTicketRequestDto requestDto) {
        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new TicketException(ErrorCode.TICKET_NOT_FOUND));

        // 티켓은 존재하지만, 소유자가 다를 때(접근권한)
        if (!ticket.getMember().getId().equals(memberId)) {
            throw new BaseException(ErrorCode.HANDLE_ACCESS_DENIED);
        }

        // 테이블 즉시 수정, repository 호출해서 save 할 필요 없음
        ticket.update(requestDto);
    }

    // 티켓 삭제
    @Transactional
    public void removeTicket(Long memberId, Long ticketId) {
        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new TicketException(ErrorCode.TICKET_NOT_FOUND));

        if (!ticket.getMember().getId().equals(memberId)) {
            throw new BaseException(ErrorCode.HANDLE_ACCESS_DENIED);
        }

        ticketRepository.delete(ticket);
    }
}
