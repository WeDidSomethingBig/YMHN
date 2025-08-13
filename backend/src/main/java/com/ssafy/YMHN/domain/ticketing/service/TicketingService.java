package com.ssafy.YMHN.domain.ticketing.service;

import com.ssafy.YMHN.domain.performance.entity.Cast;
import com.ssafy.YMHN.domain.performance.entity.Performance;
import com.ssafy.YMHN.domain.performance.entity.Platform;
import com.ssafy.YMHN.domain.performance.entity.Round;
import com.ssafy.YMHN.domain.performance.entity.Session;
import com.ssafy.YMHN.domain.performance.entity.TicketingState;
import com.ssafy.YMHN.domain.performance.repository.*;
import com.ssafy.YMHN.domain.ticket.util.OcrComponent;
import com.ssafy.YMHN.domain.ticket.util.S3Util;
import com.ssafy.YMHN.domain.ticketing.dto.*;
import com.ssafy.YMHN.domain.ticketing.repository.TicketingRepository;
import com.ssafy.YMHN.global.exception.ErrorCode;
import com.ssafy.YMHN.global.exception.PerformanceException;
import com.ssafy.YMHN.global.exception.TicketingException;
import com.ssafy.YMHN.global.service.S3Service;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TicketingService {

    private final TicketingRepository ticketingRepository;
    private final PerformanceRepository performanceRepository;
    private final RoundRepository roundRepository;
    private final CastRepository castRepository;
    private final PerformanceSessionRepository performanceSessionRepository;
    private final PreferredPerformanceRepository preferredPerformanceRepository;
    private final PreferredSessionRepository preferredSessionRepository;
    private final PlatformRepository platformRepository;
    private final S3Service s3Service;
    private final OcrComponent ocrComponent;

    public TicketingSearchResponseDto findByDate(int year, int month, int day, Long memberId) {
        LocalDate searchDate = LocalDate.of(year, month, day);
        LocalDateTime searchDateTime = searchDate.atStartOfDay();

        List<Round> rounds = ticketingRepository.findByTicketingDate(searchDateTime);

        List<PerformanceRoundDto> performanceList = rounds.stream()
                .map(round -> convertToPerformanceRoundDto(round, memberId))
                .collect(Collectors.toList());

        return TicketingSearchResponseDto.builder()
                .performanceList(performanceList)
                .build();
    }

    public TicketingSearchResponseDto findByName(String name, Long memberId) {
        List<Round> rounds = ticketingRepository.findByPerformanceNameContaining(name);

        List<PerformanceRoundDto> performanceList = rounds.stream()
                .map(round -> convertToPerformanceRoundDto(round, memberId))
                .collect(Collectors.toList());

        return TicketingSearchResponseDto.builder()
                .performanceList(performanceList)
                .build();
    }

    private PerformanceRoundDto convertToPerformanceRoundDto(Round round, Long memberId) {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy.MM.dd (E) hh:mm");
        Performance performance = round.getPerformance();

        // isPreferred 정보 확인 - 비회원이거나 선호하지 않으면 false
        Boolean isPreferred = false;
        if (memberId != null) {
            isPreferred = preferredPerformanceRepository.existsByMemberIdAndPerformanceId(memberId, performance.getId());
        }

        String posterUrl = s3Service.generatePresignedUrl(performance.getPoster());

        return PerformanceRoundDto.builder()
                .roundId(round.getId())
                .ticketingDatetime(formatter.format(round.getTicketingDatetime()))
                .roundNum(round.getRoundNum())
                .performanceId(performance.getId())
                .name(performance.getName())
                .kopisId(performance.getKopisId())
                .poster(posterUrl)
                .place(performance.getPlace())
                .startDatetime(formatter.format(performance.getStartDatetime()))
                .endDatetime(formatter.format(performance.getEndDatetime()))
                .isPreferred(isPreferred)
                .build();
    }

    public RoundDetailResponseDto findRoundDetail(Long roundId, Long memberId) {
        // Round와 Performance 정보 조회
        Round round = ticketingRepository.findByIdWithPerformanceAndInfoImages(roundId);
        if (round == null) {
            throw new TicketingException(ErrorCode.ROUND_NOT_FOUND);
        }

        // 해당 Round의 Session들 조회
        List<Session> sessions = performanceSessionRepository.findByRoundId(roundId);

        // DTO 변환
        RoundDetailDto roundDetail = convertToRoundDetailDto(round);
        PerformanceDetailDto performanceDetail = convertToPerformanceDetailDto(round.getPerformance(), memberId);
        List<SessionDto> sessionDtos = sessions.stream()
                .map(session -> convertToSessionDto(session, memberId))
                .collect(Collectors.toList());

        return RoundDetailResponseDto.builder()
                .roundInfo(roundDetail)
                .performanceInfo(performanceDetail)
                .sessions(sessionDtos)
                .build();
    }

    private RoundDetailDto convertToRoundDetailDto(Round round) {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy.MM.dd (E) hh:mm");

        return RoundDetailDto.builder()
                .roundId(round.getId())
                .roundNum(round.getRoundNum())
                .ticketingDatetime(formatter.format(round.getTicketingDatetime()))
                .openStart(formatter.format(round.getOpenStart()))
                .openEnd(formatter.format(round.getOpenEnd()))
                .build();
    }

    private PerformanceDetailDto convertToPerformanceDetailDto(Performance performance, Long memberId) {
        // isPreferred 정보 확인 - 비회원이거나 선호하지 않으면 false
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy.MM.dd (E) hh:mm");
        Boolean isPreferred = false;

        if (memberId != null) {
            isPreferred = preferredPerformanceRepository.existsByMemberIdAndPerformanceId(memberId, performance.getId());
        }

        // 예매처 정보 조회
        List<Platform> platforms = platformRepository.findByPerformanceId(performance.getId());
        List<PlatformDto> platformDtos = platforms.stream()
                .map(this::convertToPlatformDto)
                .collect(Collectors.toList());

        List<String> infoImgs = performance.getInfoImg().stream()
                .map(s3Service::generatePresignedUrl)
                .toList();

        String posterUrl = s3Service.generatePresignedUrl(performance.getPoster());

        return PerformanceDetailDto.builder()
                .performanceId(performance.getId())
                .name(performance.getName())
                .kopisId(performance.getKopisId())
                .poster(posterUrl)
                .place(performance.getPlace())
                .startDatetime(formatter.format(performance.getStartDatetime()))
                .endDatetime(formatter.format(performance.getEndDatetime()))
                .genre(performance.getGenre())
                .cast(performance.getCast())
                .runtime(performance.getRuntime())
                .enterprise(performance.getEnterprise())
                .price(performance.getPrice())
                .state(performance.getState())
                .performanceRank(performance.getPerformanceRank())
                .infoImages(infoImgs)
                .isPreferred(isPreferred)
                .platforms(platformDtos)
                .build();
    }

    private PlatformDto convertToPlatformDto(Platform platform) {
        return PlatformDto.builder()
                .platformId(platform.getId())
                .name(platform.getName())
                .link(platform.getLink())
                .build();
    }

    private SessionDto convertToSessionDto(Session session, Long memberId) {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy.MM.dd (E) hh:mm");
        // 배우 이름 목록을 쉼표로 구분된 문자열로 변환
        String actorList = session.getCasts().stream()
                .map(Cast::getActor)
                .collect(Collectors.joining(", "));

        // 선호 세션 상태 확인 - 비회원이면 NONE
        TicketingState ticketingState = TicketingState.NONE;
        if (memberId != null) {
            // WISH 상태 확인
            if (preferredSessionRepository.findByMemberIdAndSessionIdAndTicketingState(memberId, session.getId(), TicketingState.WISH).isPresent()) {
                ticketingState = TicketingState.WISH;
            }
            // OWNED 상태 확인 (WISH보다 우선순위가 높음)
            else if (preferredSessionRepository.findByMemberIdAndSessionIdAndTicketingState(memberId, session.getId(), TicketingState.OWNED).isPresent()) {
                ticketingState = TicketingState.OWNED;
            }
        }

        return SessionDto.builder()
                .sessionId(session.getId())
                .datetime(formatter.format(session.getDatetime()))
                .performanceId(session.getPerformance().getId())
                .actorList(actorList)
                .ticketingState(ticketingState)
                .build();
    }

    @Transactional
    public void insertRound(Long performanceId, LocalDateTime ticketingDatetime, Long roundNum, MultipartFile castingImg) throws IOException {
        String s3key = S3Util.generateFileKey(castingImg.getOriginalFilename());

        // minio 업로드
        s3Service.uploadObject(castingImg, s3key);

        // ocr 서버 호출
        CastingOCRResponseDto ocrResponseDto = ocrComponent.callCastingOcr(s3key);

        System.out.println("ocrResponseDto = " + ocrResponseDto);

        Performance performance = performanceRepository.findById(performanceId)
                .orElseThrow(() -> new PerformanceException(ErrorCode.PERFORMANCE_NOT_FOUND));

        Round round = Round.builder()
                .roundNum(roundNum)
                .ticketingDatetime(ticketingDatetime)
                .openStart(ocrResponseDto.getResult().getSessions().getFirst().getDatetime())
                .openEnd(ocrResponseDto.getResult().getSessions().getLast().getDatetime())
                .performance(performance)
                .build();

        roundRepository.save(round);

        List<CastingOCRResponseDto.Session> sessionList = ocrResponseDto.getResult().getSessions();
        List<String> characterNames = ocrResponseDto.getResult().getCharacterName();

        for (CastingOCRResponseDto.Session sessionDto : sessionList) {
            Session session = Session.builder()
                    .datetime(sessionDto.getDatetime())
                    .round(round)
                    .performance(performance)
                    .build();

            performanceSessionRepository.save(session);

            List<String> actorNames = sessionDto.getActorName();

            for (int j = 0; j < characterNames.size(); j++) {
                Cast cast = Cast.builder()
                        .roleName(characterNames.get(j))
                        .actor(actorNames.get(j))
                        .priority(j)
                        .session(session)
                        .build();

                castRepository.save(cast);
            }
        }
    }
}