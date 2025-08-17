package com.ssafy.YMHN.domain.schedule.service;

import com.ssafy.YMHN.domain.member.entity.Member;
import com.ssafy.YMHN.domain.performance.entity.Round;
import com.ssafy.YMHN.domain.schedule.dto.*;
import com.ssafy.YMHN.domain.schedule.entity.Schedule;
import com.ssafy.YMHN.domain.schedule.entity.ScheduleType;
import com.ssafy.YMHN.domain.schedule.repository.ScheduleRepository;
import com.ssafy.YMHN.domain.ticket.entity.Ticket;
import com.ssafy.YMHN.domain.ticket.repository.TicketRepository;
import com.ssafy.YMHN.global.exception.BaseException;
import com.ssafy.YMHN.global.exception.ErrorCode;
import com.ssafy.YMHN.global.exception.PerformanceException;
import com.ssafy.YMHN.global.service.S3Service;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import java.util.ArrayList;
import java.time.LocalTime;

@Service
@RequiredArgsConstructor
public class ScheduleService {

    private final ScheduleRepository scheduleRepository;
    private final TicketRepository ticketRepository;
    private final S3Service s3Service;

    public MonthlyScheduleResponseDto getMonthlySchedules(Long memberId, String dateParam) {
        // dateParam 파싱 (YYYYMM 형식)
        YearMonth yearMonth;
        try {
            yearMonth = YearMonth.parse(dateParam, DateTimeFormatter.ofPattern("yyyyMM"));
        } catch (DateTimeParseException e) {
            throw new BaseException(ErrorCode.INVALID_INPUT_VALUE);
        }

        // 해당 월의 시작과 끝 날짜 계산
        LocalDateTime startDate = yearMonth.atDay(1).atStartOfDay();
        LocalDateTime endDate = yearMonth.atEndOfMonth().atTime(23, 59, 59);

        // 스케줄 조회
        List<Schedule> schedules = scheduleRepository.findByMemberIdAndMonth(memberId, startDate, endDate);

        // 날짜별로 그룹화
        Map<LocalDate, List<Schedule>> schedulesByDate = schedules.stream()
                .collect(Collectors.groupingBy(schedule -> schedule.getDatetime().toLocalDate()));

        // 응답 DTO 생성
        List<DayScheduleResponseDto> dayList = schedulesByDate.entrySet().stream()
                .map(entry -> {
                    LocalDate date = entry.getKey();
                    List<Schedule> daySchedules = entry.getValue();

                    // sessionId 기반으로 중복 제거하여 통합
                    List<ScheduleResponseDto> scheduleDtos = removeDuplicateSchedulesBySessionId(daySchedules);

                    // 시간순으로 정렬
                    scheduleDtos.sort((s1, s2) -> {
                        LocalTime time1 = LocalTime.parse(s1.getTime(), DateTimeFormatter.ofPattern("HH:mm"));
                        LocalTime time2 = LocalTime.parse(s2.getTime(), DateTimeFormatter.ofPattern("HH:mm"));
                        return time1.compareTo(time2);
                    });

                    return DayScheduleResponseDto.of(date, scheduleDtos);
                })
                .sorted((d1, d2) -> {
                    LocalDate date1 = LocalDate.parse(d1.getDate(), DateTimeFormatter.ofPattern("yyyy.M.d"));
                    LocalDate date2 = LocalDate.parse(d2.getDate(), DateTimeFormatter.ofPattern("yyyy.M.d"));
                    return date1.compareTo(date2);
                })
                .collect(Collectors.toList());

        return MonthlyScheduleResponseDto.builder()
                .dayList(dayList)
                .build();
    }

    /**
     * 같은 sessionId를 가진 스케줄들을 하나로 통합하여 중복을 제거
     */
    private List<ScheduleResponseDto> removeDuplicateSchedulesBySessionId(List<Schedule> daySchedules) {
        // sessionId가 null이 아닌 스케줄들을 sessionId로 그룹화
        Map<String, List<Schedule>> schedulesBySessionId = daySchedules.stream()
                .filter(schedule -> schedule.getSession() != null)
                .collect(Collectors.groupingBy(schedule -> schedule.getSession().getId().toString()));

        // sessionId가 null인 스케줄들 (개인 일정 등)은 그대로 유지
        List<Schedule> schedulesWithoutSession = daySchedules.stream()
                .filter(schedule -> schedule.getSession() == null)
                .collect(Collectors.toList());

        List<ScheduleResponseDto> result = new ArrayList<>();

        // sessionId가 있는 스케줄들을 통합
        schedulesBySessionId.forEach((sessionId, schedules) -> {
            if (!schedules.isEmpty()) {
                // 첫 번째 스케줄을 대표로 사용 (모든 스케줄이 같은 내용을 가짐)
                Schedule representativeSchedule = schedules.get(0);
                result.add(ScheduleResponseDto.from(representativeSchedule));
            }
        });

        // sessionId가 없는 스케줄들 추가
        schedulesWithoutSession.forEach(schedule ->
                result.add(ScheduleResponseDto.from(schedule))
        );

        return result;
    }

    public ScheduleDetailResponseDto getPersonalScheduleDetail(Long memberId, Long scheduleId) {
        Schedule schedule = scheduleRepository.findByIdAndMemberIdAndType(scheduleId, memberId, ScheduleType.PERSONAL)
                .orElseThrow(() -> new BaseException(ErrorCode.SCHEDULE_NOT_FOUND));

        return convertToDetailResponseDto(schedule);
    }

    public ScheduleDetailResponseDto getPerformanceScheduleDetail(Long memberId, Long scheduleId) {
        Schedule schedule = scheduleRepository.findByIdAndMemberIdAndType(scheduleId, memberId, ScheduleType.PERFORMANCE)
                .orElseThrow(() -> new BaseException(ErrorCode.SCHEDULE_NOT_FOUND));

        // 해당 공연의 모든 티켓을 조회하여 스케줄에 설정
        if (schedule.getSession() != null) {
            List<Ticket> tickets = ticketRepository.findBySessionIdAndMemberId(
                    schedule.getSession().getId(), memberId);
            schedule.updateTickets(tickets);
        }

        return convertToDetailResponseDto(schedule);
    }

    public ScheduleDetailResponseDto getScheduleDetail(Long memberId, Long scheduleId) {
        Schedule schedule = scheduleRepository.findByIdAndMemberId(scheduleId, memberId)
                .orElseThrow(() -> new BaseException(ErrorCode.SCHEDULE_NOT_FOUND));

        return convertToDetailResponseDto(schedule);
    }

    @Transactional
    public void linkTicketsToSchedules() {
        // 모든 관람 스케줄 조회
        List<Schedule> performanceSchedules = scheduleRepository.findByTypeAndMemberId(ScheduleType.PERFORMANCE, 1L);

        for (Schedule schedule : performanceSchedules) {
            if (schedule.getSession() != null) {
                // 해당 session_id를 가진 티켓들 조회
                List<Ticket> tickets = ticketRepository.findBySessionIdAndMemberId(
                        schedule.getSession().getId(), schedule.getMember().getId());

                // 티켓들을 스케줄과 연결
                for (Ticket ticket : tickets) {
                    ticket.updateSchedule(schedule);
                }

                // 스케줄에 티켓 리스트 설정
                schedule.updateTickets(tickets);
            }
        }
    }

    private ScheduleDetailResponseDto convertToDetailResponseDto(Schedule schedule) {
        String time = schedule.getDatetime().format(DateTimeFormatter.ofPattern("HH:mm"));
        String date = schedule.getDatetime().format(DateTimeFormatter.ofPattern("yyyy년 M월 d일 (E)"));
        String type = schedule.getType().getLabel();

        ScheduleDetailResponseDto.ScheduleDetailResponseDtoBuilder builder = ScheduleDetailResponseDto.builder()
                .scheduleId(schedule.getId().toString())
                .type(type)
                .date(date)
                .time(time)
                .content(schedule.getContent())
                .note(schedule.getNote());

        // round_id가 있는 경우
        if (schedule.getRound() != null) {
            builder.roundId(schedule.getRound().getId().toString());
        }

        // session_id가 있는 경우 (관람 타입)
        if (schedule.getSession() != null) {
            builder.sessionId(schedule.getSession().getId().toString());

            // 관람 타입인 경우 추가 정보
            if (schedule.getType() == ScheduleType.PERFORMANCE) {
                String casts = schedule.getSession().getCasts().stream()
                        .map(cast -> cast.getActor())
                        .collect(Collectors.joining(", "));
                builder.casts(casts);

                // 공연 정보 추가
                if (schedule.getSession().getPerformance() != null) {
                    builder.performanceTitle(schedule.getSession().getPerformance().getName());
                    builder.venue(schedule.getSession().getPerformance().getPlace());
                    builder.performanceId(schedule.getSession().getPerformance().getId().toString());

                    // poster 정보 추가 (infoImg의 첫 번째 이미지를 poster로 사용)
                    // S3 서비스를 통해 완전한 URL로 변환
                    List<String> infoImages = schedule.getSession().getPerformance().getInfoImg();
                    if (infoImages != null && !infoImages.isEmpty()) {
                        String posterUrl = s3Service.generatePresignedUrl(infoImages.get(0));
                        builder.poster(posterUrl);
                    }
                }
            }
        }

        // 티켓 정보가 있는 경우
        if (schedule.getTickets() != null && !schedule.getTickets().isEmpty()) {
            List<TicketInfoDto> ticketDtos = schedule.getTickets().stream()
                    .map(ticket -> {
                        String ticketUrl = s3Service.generatePresignedUrl(ticket.getImg());
                        return TicketInfoDto.from(ticket, ticketUrl);
                    })
                    .collect(Collectors.toList());
            builder.tickets(ticketDtos);
        }

        return builder.build();
    }

    // 개인 일정 추가
    @Transactional
    public void createPersonalSchedule(Member member, PersonalScheduleRequestDto requestDto) {

        LocalDateTime scheduleDateTime = LocalDateTime.of(requestDto.getDate(), requestDto.getTime());

        Schedule schedule = Schedule.builder()
                .content(requestDto.getContent())
                .datetime(scheduleDateTime)
                .note(requestDto.getNote())
                .member(member)
                .type(ScheduleType.PERSONAL)
                .build();

        scheduleRepository.save(schedule);
    }

    // 공연 일정 추가
    @Transactional
    public Schedule createPerformanceSchedule(Member member, Ticket ticket) {
        Schedule schedule = Schedule.of(member, ticket);
        scheduleRepository.save(schedule);
        return schedule;
    }

    @Transactional
    public void createTicketingSchedule(Member member, Round round) {
        Schedule schedule = Schedule.of(member, round);
        scheduleRepository.save(schedule);
    }

    // 개인 일정 수정
    @Transactional
    public void updatePersonalSchedule(Long memberId, Long scheduleId, PersonalScheduleUpdateRequestDto requestDto) {
        Schedule schedule = scheduleRepository.findByIdAndMemberIdAndType(scheduleId, memberId, ScheduleType.PERSONAL)
                .orElseThrow(() -> new BaseException(ErrorCode.SCHEDULE_NOT_FOUND));

        LocalDateTime scheduleDateTime = LocalDateTime.of(requestDto.getDate(), requestDto.getTime());
        schedule.updatePersonalSchedule(scheduleDateTime, requestDto.getContent(), requestDto.getNote());

        scheduleRepository.save(schedule);
    }

    // 일정 삭제
    @Transactional
    public void deleteSchedule(Long memberId, Long scheduleId) {
        Schedule schedule = scheduleRepository.findByIdAndMemberId(scheduleId, memberId)
                .orElseThrow(() -> new BaseException(ErrorCode.SCHEDULE_NOT_FOUND));

        scheduleRepository.delete(schedule);
    }

    @Transactional
    public void deleteTicketingSchedule(Round round) {
        Schedule schedule = scheduleRepository.findByRound(round)
                .orElseThrow(() -> new PerformanceException(ErrorCode.PERFORMANCE_NOT_FOUND));

        scheduleRepository.delete(schedule);
    }
}