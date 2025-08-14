package com.ssafy.YMHN.domain.performance.service;

import com.ssafy.YMHN.domain.member.entity.Member;
import com.ssafy.YMHN.domain.performance.dto.*;
import com.ssafy.YMHN.domain.performance.entity.*;
import com.ssafy.YMHN.domain.performance.repository.PerformanceRepository;
import com.ssafy.YMHN.domain.performance.repository.PreferredPerformanceRepository;
import com.ssafy.YMHN.domain.performance.repository.RoundRepository;
import com.ssafy.YMHN.domain.performance.repository.CastRepository;
import com.ssafy.YMHN.domain.performance.repository.PerformanceSessionRepository;
import com.ssafy.YMHN.domain.performance.repository.PreferredSessionRepository;
import com.ssafy.YMHN.domain.schedule.service.ScheduleService;
import com.ssafy.YMHN.global.exception.ErrorCode;
import com.ssafy.YMHN.global.exception.PerformanceException;
import com.ssafy.YMHN.global.service.S3Service;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PerformanceService {

    private final PerformanceRepository performanceRepository;
    private final RoundRepository roundRepository;
    private final CastRepository castRepository;
    private final PreferredPerformanceRepository preferredPerformanceRepository;
    private final PerformanceSessionRepository performanceSessionRepository;
    private final PreferredSessionRepository preferredSessionRepository;
    private final ScheduleService scheduleService;
    private final S3Service s3Service;

    public PerformanceListResponse searchPerformances(PerformanceSearchRequest request) {
        if ("name".equals(request.getType())) {
            return searchPerformancesByName(request);
        } else {
            return searchPerformancesByPage(request);
        }
    }

    private PerformanceListResponse searchPerformancesByPage(PerformanceSearchRequest request) {
        // 장르 필터링
        String genre = null;
        if (request.getGenre() != null && !"all".equals(request.getGenre())) {
            genre = request.getGenre();
        }

        // 상태 필터링
        List<PerformanceState> states = getActiveStates();
        if ("inactive".equals(request.getState())) {
            states = getInactiveStates();
        } else if ("active".equals(request.getState())) {
            states = getActiveStates();
        }

        PageRequest pageRequest = PageRequest.of(request.getPage(), request.getSize());

        // 정렬 조건에 따른 PageRequest 생성
        if ("rank".equals(request.getOrder())) {
            pageRequest = PageRequest.of(request.getPage(), request.getSize(),
                    org.springframework.data.domain.Sort.by("performanceRank").ascending());
        } else if ("latest".equals(request.getOrder())) {
            pageRequest = PageRequest.of(request.getPage(), request.getSize(),
                    org.springframework.data.domain.Sort.by("startDatetime").descending());
        } else {
            pageRequest = PageRequest.of(request.getPage(), request.getSize(),
                    org.springframework.data.domain.Sort.by("startDatetime").ascending());
        }

        Page<Performance> performancePage = performanceRepository.findPerformancesByConditions(
                genre, states, pageRequest);

        List<PerformanceResponse> performanceResponses = performancePage.getContent().stream()
                .map(performance ->
                        PerformanceResponse.from(
                                performance,
                                s3Service.generatePresignedUrl(performance.getPoster())
                        )
                )
                .collect(Collectors.toList());

        int nextPage = performancePage.hasNext() ? request.getPage() + 1 : -1;

        return PerformanceListResponse.builder()
                .nextPage(nextPage)
                .size(performanceResponses.size())
                .performanceList(performanceResponses)
                .build();
    }

    private PerformanceListResponse searchPerformancesByName(PerformanceSearchRequest request) {
        List<PerformanceState> states = getActiveStates();
        if ("inactive".equals(request.getState())) {
            states = getInactiveStates();
        } else if ("active".equals(request.getState())) {
            states = getActiveStates();
        }

        List<Performance> performances = performanceRepository.findPerformancesByName(
                request.getName(), states);

        List<PerformanceResponse> performanceResponses = performances.stream()
                .map(performance ->
                        PerformanceResponse.from(
                                performance,
                                s3Service.generatePresignedUrl(performance.getPoster())
                        )
                )
                .collect(Collectors.toList());

//        List<PerformanceResponse> performanceResponses = performances.stream()
//                .map(PerformanceResponse::from)
//                .collect(Collectors.toList());

        return PerformanceListResponse.builder()
                .nextPage(-1) // 이름 검색은 페이지네이션 없음
                .size(performanceResponses.size())
                .performanceList(performanceResponses)
                .build();
    }

    private List<PerformanceState> getActiveStates() {
        return Arrays.asList(
                PerformanceState.ONGOING,
                PerformanceState.UPCOMING,
                PerformanceState.OPEN_RUN,
                PerformanceState.LIMITED_RUN,
                PerformanceState.CLOSING_SOON
        );
    }

    private List<PerformanceState> getInactiveStates() {
        return Arrays.asList(PerformanceState.ENDED);
    }

    public PerformanceDetailListResponse getPerformanceDetail(Long performanceId, PerformanceDetailRequest request) {
        // 공연 정보 조회
        Performance performance = performanceRepository.findByIdAndNotDeleted(performanceId)
                .orElseThrow(() -> new PerformanceException(ErrorCode.PERFORMANCE_NOT_FOUND));

        // 회차 정보 조회
        List<Round> rounds = roundRepository.findByPerformanceId(performanceId);

        // 배우 정보 조회 (필터링 조건에 따라)
        List<Cast> casts = getCastsByFilter(performanceId, request);

        // 회차별 배우 정보 매핑
        List<RoundResponse> roundResponses = createRoundResponses(rounds, casts);

        // 배역별 배우 정보 매핑
        List<RoleResponse> roleResponses = createRoleResponses(casts);

        String presignedPoster = s3Service.generatePresignedUrl(performance.getPoster());

        List<String> presignedUrls = performance.getInfoImg().stream()
                .map(s3Service::generatePresignedUrl)
                .toList();

        return PerformanceDetailListResponse.builder()
                .performance(PerformanceDetailResponse.from(performance, presignedPoster, presignedUrls))
                .roundList(roundResponses)
                .roleList(roleResponses)
                .build();
    }


    private List<Cast> getCastsByFilter(Long performanceId, PerformanceDetailRequest request) {
        if (request == null || request.getType() == null) {
            return castRepository.findByPerformanceId(performanceId);
        }

        switch (request.getType()) {
            case "cast":
                // 배역과 배우 모두 지정된 경우: 해당 배역의 특정 배우만 필터링
                if (request.getCharacter() != null && !request.getCharacter().isEmpty() &&
                        request.getActor() != null && !request.getActor().isEmpty()) {
                    return castRepository.findByPerformanceIdAndCharactersAndActors(performanceId, request.getCharacter(), request.getActor());
                }
                // 배우만 지정된 경우
                else if (request.getActor() != null && !request.getActor().isEmpty()) {
                    return castRepository.findByPerformanceIdAndActors(performanceId, request.getActor());
                }
                // 배역만 지정된 경우
                else if (request.getCharacter() != null && !request.getCharacter().isEmpty()) {
                    return castRepository.findByPerformanceIdAndCharacters(performanceId, request.getCharacter());
                }
                // 둘 다 지정되지 않은 경우
                else {
                    return castRepository.findByPerformanceId(performanceId);
                }
            case "date":
                // 날짜별 조회는 회차 정보를 통해 처리
                break;
        }

        return castRepository.findByPerformanceId(performanceId);
    }

    private List<RoundResponse> createRoundResponses(List<Round> rounds, List<Cast> casts) {
        return rounds.stream()
                .map(round -> {
                    // 해당 회차의 배우들 찾기
                    List<String> actorList = casts.stream()
                            .filter(cast -> cast.getSession().getRound().getId().equals(round.getId()))
                            .map(Cast::getActor)
                            .distinct()
                            .collect(Collectors.toList());

                    return RoundResponse.from(round, actorList);
                })
                .filter(roundResponse -> !roundResponse.getActorList().isEmpty()) // 빈 배우 리스트는 제외
                .collect(Collectors.toList());
    }

    private List<RoleResponse> createRoleResponses(List<Cast> casts) {
        Map<String, List<String>> roleActorMap = casts.stream()
                .collect(Collectors.groupingBy(
                        Cast::getRoleName,
                        Collectors.mapping(Cast::getActor, Collectors.toList())
                ));

        return roleActorMap.entrySet().stream()
                .map(entry -> RoleResponse.builder()
                        .roleName(entry.getKey())
                        .actorList(entry.getValue())
                        .build())
                .collect(Collectors.toList());
    }

    public PerformanceRecommendationResponse getRecommendedPerformances() {
        // 관리자가 선정한 추천 공연 5개 (ID: 1,2,3,4,5)
        List<Long> recommendedIds = Arrays.asList(1073L, 1033L, 884L, 654L, 439L, 1012L);
        
        List<Performance> recommendedPerformances = performanceRepository.findAllById(recommendedIds);

        List<PerformanceResponse> performanceResponses = recommendedPerformances.stream()
                .map(performance ->
                        PerformanceResponse.from(
                                performance,
                                s3Service.generatePresignedUrl(performance.getPoster())
                        )
                )
                .collect(Collectors.toList());

        return PerformanceRecommendationResponse.builder()
                .recommendationList(performanceResponses)
                .build();
    }

    // 선호 공연 조회
    public PerformancePreferenceResponseDto getPreferencePerformance(Long memberId) {
        List<PreferredPerformance> preferredPerformances = preferredPerformanceRepository.findAllByMemberId(memberId);

        List<PerformanceResponse> preferredPerformanceList = preferredPerformances.stream()
                .map(preferredPerformance ->
                        PerformanceResponse.from(
                                preferredPerformance.getPerformance(),
                                s3Service.generatePresignedUrl(preferredPerformance.getPerformance().getPoster())
                        )
                )
                .collect(Collectors.toList());

        return new PerformancePreferenceResponseDto(preferredPerformanceList);
    }

    // 선호 공연 등록
    @Transactional
    public void insertPreferencePerformance(Member member, Long performanceId) {
        Performance performance = performanceRepository.findById(performanceId)
                .orElseThrow(() -> new PerformanceException(ErrorCode.PERFORMANCE_NOT_FOUND));

        if (preferredPerformanceRepository.existsByMemberIdAndPerformanceId(member.getId(), performanceId)) {
            throw new PerformanceException(ErrorCode.PERFORMANCE_ALREADY_EXISTS);
        }

        List<Round> roundList = roundRepository.findByPerformanceId(performanceId);
        for (Round round : roundList) {
            scheduleService.createTicketingSchedule(member, round);
        }

        PreferredPerformance preferredPerformance = PreferredPerformance.builder()
                .member(member)
                .performance(performance)
                .build();

        preferredPerformanceRepository.save(preferredPerformance);
    }

    // 선호 공연 삭제
    public void deletePreferencePerformance(Member member, Long performanceId) {
        PreferredPerformance preferredPerformance = preferredPerformanceRepository.findByMemberIdAndPerformanceId(member.getId(), performanceId)
                .orElseThrow(() -> new PerformanceException(ErrorCode.PERFORMANCE_LIKE_NOT_FOUND));

        List<Round> roundList = roundRepository.findByPerformanceId(performanceId);
        for (Round round : roundList) {
            scheduleService.deleteTicketingSchedule(round);
        }

        preferredPerformanceRepository.delete(preferredPerformance);
    }

    // 공연의 세션 리스트 조회
    public SessionListResponse getPerformanceSessions(Long performanceId, Long memberId, String type, String character, String actor) {
        // 공연 정보 조회
        Performance performance = performanceRepository.findByIdAndNotDeleted(performanceId)
                .orElseThrow(() -> new PerformanceException(ErrorCode.PERFORMANCE_NOT_FOUND));

        // 해당 공연의 모든 세션 조회
        List<Session> sessions = performanceSessionRepository.findByPerformanceId(performanceId);

        // 해당 공연의 모든 배우 정보 조회
        List<Cast> casts = castRepository.findByPerformanceId(performanceId);

        // 필터링 적용
        List<Session> filteredSessions = filterSessions(sessions, casts, type, character, actor);

        // 관심 공연 여부 확인
        boolean isPreferred = false;
        if (memberId != null) {
            isPreferred = preferredPerformanceRepository.existsByMemberIdAndPerformanceId(memberId, performanceId);
        }

        String posterUrl = s3Service.generatePresignedUrl(performance.getPoster());
        List<String> infoUrls = performance.getInfoImg().stream()
                .map(s3Service::generatePresignedUrl)
                .collect(Collectors.toList());

        return SessionListResponse.from(performance, filteredSessions, casts, isPreferred, memberId, preferredSessionRepository, posterUrl, infoUrls);
    }

    // 세션 필터링 로직
    private List<Session> filterSessions(List<Session> sessions, List<Cast> casts, String type, String character, String actor) {
        if (type == null) {
            return sessions; // 필터링 없음
        }

        switch (type) {
            case "date":
                // 날짜 순 정렬 (이미 Repository에서 정렬되어 옴)
                return sessions;

            case "cast":
                return filterSessionsByCast(sessions, casts, character, actor);

            default:
                return sessions;
        }
    }

    // 배역/배우별 세션 필터링
    private List<Session> filterSessionsByCast(List<Session> sessions, List<Cast> casts, String character, String actor) {
        // 필터링 조건에 맞는 세션 ID들 찾기
        Set<Long> filteredSessionIds = casts.stream()
                .filter(cast -> {
                    boolean characterMatch = character == null || cast.getRoleName().equals(character);
                    boolean actorMatch = actor == null || cast.getActor().equals(actor);
                    return characterMatch && actorMatch;
                })
                .map(cast -> cast.getSession().getId())
                .collect(Collectors.toSet());

        // 필터링된 세션만 반환
        return sessions.stream()
                .filter(session -> filteredSessionIds.contains(session.getId()))
                .collect(Collectors.toList());
    }
}