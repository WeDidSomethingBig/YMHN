package com.ssafy.YMHN.domain.schedule.entity;

import com.ssafy.YMHN.domain.member.entity.Member;
import com.ssafy.YMHN.domain.performance.entity.Performance;
import com.ssafy.YMHN.domain.performance.entity.Round;
import com.ssafy.YMHN.domain.performance.entity.Session;
import com.ssafy.YMHN.domain.ticket.entity.Ticket;
import com.ssafy.YMHN.domain.ticket.entity.TicketType;
import com.ssafy.YMHN.global.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Getter
@Builder
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
public class Schedule extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private LocalDateTime datetime;

    @Column(nullable = false)
    private String content;

    @Column(nullable = false)
    private ScheduleType type;

    private String note;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "member_id", nullable = false)
    private Member member;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "session_id")
    private Session session;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "round_id")
    private Round round;

    @OneToMany(mappedBy = "schedule", fetch = FetchType.LAZY, cascade = CascadeType.ALL)
    private List<Ticket> tickets;

    public void updateTickets(List<Ticket> tickets) {
        this.tickets = tickets;
    }

    public void updatePersonalSchedule(LocalDateTime datetime, String content, String note) {
        this.datetime = datetime;
        this.content = content;
        this.note = note;
    }

    public void updateScheduleType(ScheduleType scheduleType) {
        this.type = scheduleType;
    }

    public static Schedule of(Member member, Ticket ticket) {
        Session session = ticket.getSession();
        Round round = session.getRound();
        Performance performance = round.getPerformance();

        ScheduleType scheduleType = ScheduleType.PERFORMANCE;
        if (ticket.getTicketType().equals(TicketType.SEND)) {
            scheduleType = ScheduleType.SEND;
        }

        return Schedule.builder()
                .datetime(session.getDatetime())
                .content(performance.getName())
                .type(scheduleType)
                .session(session)
                .member(member)
                .build();
    }

    public static Schedule of(Member member, Round round) {
        return Schedule.builder()
                .datetime(round.getTicketingDatetime())
                .content(round.getPerformance().getName())
                .type(ScheduleType.TICKETING)
                .round(round)
                .member(member)
                .build();
    }
}
