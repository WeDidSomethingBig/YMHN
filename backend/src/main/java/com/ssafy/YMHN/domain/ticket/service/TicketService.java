package com.ssafy.YMHN.domain.ticket.service;

import com.ssafy.YMHN.domain.member.entity.Member;
import com.ssafy.YMHN.domain.performance.entity.Performance;
import com.ssafy.YMHN.domain.performance.entity.PreferredSession;
import com.ssafy.YMHN.domain.performance.entity.Session;
import com.ssafy.YMHN.domain.performance.entity.TicketingState;
import com.ssafy.YMHN.domain.performance.repository.PerformanceSessionRepository;
import com.ssafy.YMHN.domain.performance.repository.PreferredSessionRepository;
import com.ssafy.YMHN.domain.schedule.entity.Schedule;
import com.ssafy.YMHN.domain.schedule.entity.ScheduleType;
import com.ssafy.YMHN.domain.schedule.service.ScheduleService;
import com.ssafy.YMHN.domain.ticket.dto.*;
import com.ssafy.YMHN.domain.ticket.entity.Ticket;
import com.ssafy.YMHN.domain.ticket.entity.TicketType;
import com.ssafy.YMHN.domain.ticket.repository.TicketRepository;
import com.ssafy.YMHN.domain.ticket.util.OcrComponent;
import com.ssafy.YMHN.domain.ticket.util.S3Util;
import com.ssafy.YMHN.global.exception.BaseException;
import com.ssafy.YMHN.global.exception.ErrorCode;
import com.ssafy.YMHN.global.exception.PerformanceException;
import com.ssafy.YMHN.global.exception.TicketException;
import com.ssafy.YMHN.global.service.S3Service;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TicketService {
    private final S3Service s3Service;
    private final OcrComponent ocrComponent;
    private final TicketRepository ticketRepository;
    private final PerformanceSessionRepository sessionRepository;
    private final ScheduleService scheduleService;
    private final PreferredSessionRepository preferredSessionRepository;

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
                Ticket ticket = Ticket.of(ocrResponseDto, s3key, member, session);

                Performance performance = session.getPerformance();
                String posterUrl = s3Service.generatePresignedUrl(performance.getPoster());
                String ticketUrl = s3Service.generatePresignedUrl(s3key);

                // 성공 리스트에 추가
                responseDto.addSuccessTicket(ticket, s3key, posterUrl, ticketUrl);
            } catch (Exception e) {
                // 실패 리스트에 추가
                responseDto.addFailureTicket(receipt.getOriginalFilename(), e.getMessage());
            }
        }

        return responseDto;
    }

    @Transactional
    public TicketRegisterResultResponseDto registerTickets(List<TicketRequestDto> requestDtos, Member member) {
        TicketRegisterResultResponseDto responseDto = new TicketRegisterResultResponseDto();

        for (TicketRequestDto requestDto : requestDtos) {
            try {
                Session session = sessionRepository.findById(requestDto.getSessionId()).orElseThrow(
                        () -> new PerformanceException(ErrorCode.PERFORMANCE_NOT_FOUND)
                );

                Ticket ticket = Ticket.of(member, session, requestDto);

                // 일정에 등록
                Schedule schedule = scheduleService.createPerformanceSchedule(member, ticket);
                ticket.updateSchedule(schedule);
                ticketRepository.save(ticket);

                // PreferredSession Upsert
                PreferredSession preferredSession = preferredSessionRepository
                        .findByMemberIdAndSessionId(member.getId(), session.getId())
                        .orElseGet(() -> PreferredSession.builder()
                                .member(member)
                                .session(session)
                                .ticketingState(TicketingState.OWNED)
                                .build());

                preferredSession.updateStateToOwned();
                preferredSessionRepository.save(preferredSession);

                Performance performance = session.getPerformance();
                String posterUrl = s3Service.generatePresignedUrl(performance.getPoster());
                String ticketUrl = s3Service.generatePresignedUrl(requestDto.getReceiptImg());

                responseDto.addSuccessTicket(ticket, requestDto.getReceiptImg(), posterUrl, ticketUrl);
            } catch (RuntimeException e) {
                responseDto.addFailureTicket(requestDto.getCode(), e.getMessage());
            }
        }
        return responseDto;
    }

    public List<TicketResponseDto> getMyTickets(Member member) {
        List<Ticket> ownedTicketList = ticketRepository.findAllByMember(member);

        List<TicketResponseDto> ticketResponseDtoList = new ArrayList<>();
        for (Ticket ticket : ownedTicketList) {
            Performance performance = ticket.getSession().getPerformance();
            String ticketUrl = s3Service.generatePresignedUrl(performance.getPoster());
            ticketResponseDtoList.add(TicketResponseDto.of(ticket, ticketUrl));
        }

        return ticketResponseDtoList;
    }

    public TicketDetailResponseDto getTicketDetails(Long ticketId, Member member) {
        Ticket ticket = ticketRepository.findByIdAndMember(ticketId, member)
                .orElseThrow(() -> new TicketException(ErrorCode.TICKET_NOT_FOUND));

        Performance performance = ticket.getSession().getPerformance();

        String posterUrl = s3Service.generatePresignedUrl(performance.getPoster());
        String ticketUrl = s3Service.generatePresignedUrl(ticket.getImg());

        return TicketDetailResponseDto.of(ticket, posterUrl, ticketUrl);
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

        ScheduleType newScheduleType = getScheduleTypeFromTicketType(requestDto.getTicketType());
        Schedule schedule = ticket.getSchedule();

        if (schedule != null && newScheduleType != null) {
            schedule.updateScheduleType(newScheduleType);
        }

        // 테이블 즉시 수정, repository 호출해서 save 할 필요 없음
        ticket.update(requestDto);
    }

    // TicketType을 ScheduleType으로 변환
    private ScheduleType getScheduleTypeFromTicketType(TicketType ticketType) {
        if (ticketType == null) {
            return null; // 티켓 타입이 null이면 스케줄 타입도 변경하지 않음
        }
        switch (ticketType) {
            case ACCEPT:
            case PURCHASE: // '양수'와 '직접 예매'는 '관람' 스케줄로 유지
                return ScheduleType.PERFORMANCE;
            case SEND: // '양도'는 '양도' 스케줄로 변경
                return ScheduleType.SEND;
            default:
                return null; // 다른 타입은 변경하지 않음
        }
    }

    // 티켓 삭제
    @Transactional
    public void removeTicket(Long memberId, Long ticketId) {
        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new TicketException(ErrorCode.TICKET_NOT_FOUND));

        if (!ticket.getMember().getId().equals(memberId)) {
            throw new BaseException(ErrorCode.HANDLE_ACCESS_DENIED);
        }

        // 티켓이 참조하는 스케줄이 있는지 확인
        Schedule schedule = ticket.getSchedule();

        // 티켓 삭제
        ticketRepository.delete(ticket);

        // 스케줄이 존재한다면 함께 삭제 (하나의 티켓이 하나의 스케줄을 생성하므로)
        if (schedule != null) {
            scheduleService.deleteSchedule(memberId, schedule.getId());
        }
    }
}
