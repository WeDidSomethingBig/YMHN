package com.ssafy.YMHN.domain.performance.dto;

import com.ssafy.YMHN.domain.performance.entity.Session;
import com.ssafy.YMHN.domain.performance.entity.Performance;
import com.ssafy.YMHN.domain.performance.entity.Cast;
import com.ssafy.YMHN.domain.performance.entity.PreferredSession;
import com.ssafy.YMHN.domain.performance.entity.TicketingState;
import com.ssafy.YMHN.domain.performance.repository.PreferredSessionRepository;
import lombok.Builder;
import lombok.Getter;

import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@Getter
@Builder
public class SessionListResponse {
    private PerformanceInfo performance;
    private List<SessionInfo> sessions;
    private List<RoleInfo> roles;

    public enum SessionStatus {
        NONE, OWNED, WISH
    }

    @Getter
    @Builder
    public static class PerformanceInfo {
        private Long id;
        private String name;
        private String state;
        private String startDateTime;
        private String endDateTime;
        private String runTime;
        private String genre;
        private String poster;
        private Boolean is_preferred;
        private List<String> infoImg;
    }

    @Getter
    @Builder
    public static class SessionInfo {
        private Long sessionId;
        private String date;
        private String time;
        private String actors;
        private SessionStatus sessionStatus;
    }

    @Getter
    @Builder
    public static class RoleInfo {
        private String roleName;
        private List<String> actorList;
    }

    public static SessionListResponse from(Performance performance, List<Session> sessions, List<Cast> casts,
                                           boolean isPreferred, Long memberId, PreferredSessionRepository preferredSessionRepository,
                                           String posterUrl, List<String> infoUrls) {
        // 공연 정보
        String runtime = performance.getRuntime();
        if (runtime != null && !runtime.endsWith("분")) {
            runtime += "분";
        }

        PerformanceInfo performanceInfo = PerformanceInfo.builder()
                .id(performance.getId())
                .name(performance.getName())
                .state(performance.getState().getLabel())
                .startDateTime(performance.getStartDatetime().format(DateTimeFormatter.ofPattern("yyyy.MM.dd (E)")))
                .endDateTime(performance.getEndDatetime().format(DateTimeFormatter.ofPattern("yyyy.MM.dd (E)")))
                .runTime(runtime)
                .genre(performance.getGenre())
                .poster(posterUrl)
                .is_preferred(isPreferred)
                .infoImg(infoUrls)
                .build();

        // 세션 정보
        List<SessionInfo> sessionInfos = sessions.stream()
                .map(session -> {
                    // 해당 세션의 배우들 찾기
                    List<String> actorList = casts.stream()
                            .filter(cast -> cast.getSession().getId().equals(session.getId()))
                            .map(Cast::getActor)
                            .distinct()
                            .collect(Collectors.toList());

                    // 배우들을 하나의 문자열로 합치기
                    String actors = String.join(", ", actorList);

                    // 날짜와 시간 포맷팅
                    DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("yyyy.M.d (E)");
                    DateTimeFormatter timeFormatter = DateTimeFormatter.ofPattern("HH:mm");

                    // 세션 상태 확인
                    SessionStatus sessionStatus = SessionStatus.NONE;
                    if (memberId != null) {
                        Optional<PreferredSession> preferredSession = preferredSessionRepository.findByMemberIdAndSessionId(memberId, session.getId());
                        if (preferredSession.isPresent()) {
                            TicketingState ticketingState = preferredSession.get().getTicketingState();
                            if (ticketingState == TicketingState.OWNED) {
                                sessionStatus = SessionStatus.OWNED;
                            } else if (ticketingState == TicketingState.WISH) {
                                sessionStatus = SessionStatus.WISH;
                            }
                        }
                    }

                    return SessionInfo.builder()
                            .sessionId(session.getId())
                            .date(session.getDatetime().format(dateFormatter))
                            .time(session.getDatetime().format(timeFormatter))
                            .actors(actors)
                            .sessionStatus(sessionStatus)
                            .build();
                })
                .collect(Collectors.toList());

        // 배역 정보
        Map<String, List<String>> roleActorMap = casts.stream()
                .collect(Collectors.groupingBy(
                        Cast::getRoleName,
                        Collectors.mapping(Cast::getActor, Collectors.toList())
                ));

        List<RoleInfo> roleInfos = roleActorMap.entrySet().stream()
                .map(entry -> RoleInfo.builder()
                        .roleName(entry.getKey())
                        .actorList(new ArrayList<>(new HashSet<>(entry.getValue())))
                        .build())
                .collect(Collectors.toList());

        return SessionListResponse.builder()
                .performance(performanceInfo)
                .sessions(sessionInfos)
                .roles(roleInfos)
                .build();
    }
} 