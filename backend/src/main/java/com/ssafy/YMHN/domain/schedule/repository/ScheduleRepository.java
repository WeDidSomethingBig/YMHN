package com.ssafy.YMHN.domain.schedule.repository;

import com.ssafy.YMHN.domain.performance.entity.Round;
import com.ssafy.YMHN.domain.schedule.entity.Schedule;
import com.ssafy.YMHN.domain.schedule.entity.ScheduleType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface ScheduleRepository extends JpaRepository<Schedule, Long> {

    @Query("SELECT s FROM Schedule s WHERE s.member.id = :memberId " +
            "AND s.datetime >= :startDate AND s.datetime < :endDate " +
            "AND s.isDeleted = false " +
            "ORDER BY s.datetime")
    List<Schedule> findByMemberIdAndMonth(
            @Param("memberId") Long memberId,
            @Param("startDate") LocalDateTime startDate,
            @Param("endDate") LocalDateTime endDate
    );

    @Query("SELECT DISTINCT s FROM Schedule s " +
            "LEFT JOIN FETCH s.tickets " +
            "LEFT JOIN FETCH s.session " +
            "LEFT JOIN FETCH s.round " +
            "WHERE s.id = :scheduleId " +
            "AND s.member.id = :memberId " +
            "AND s.type = :type " +
            "AND s.isDeleted = false")
    Optional<Schedule> findByIdAndMemberIdAndType(
            @Param("scheduleId") Long scheduleId,
            @Param("memberId") Long memberId,
            @Param("type") ScheduleType type
    );

    @Query("SELECT DISTINCT s FROM Schedule s " +
            "LEFT JOIN FETCH s.tickets " +
            "LEFT JOIN FETCH s.session " +
            "LEFT JOIN FETCH s.round " +
            "WHERE s.id = :scheduleId " +
            "AND s.member.id = :memberId " +
            "AND s.isDeleted = false")
    Optional<Schedule> findByIdAndMemberId(
            @Param("scheduleId") Long scheduleId,
            @Param("memberId") Long memberId
    );

    @Query("SELECT s FROM Schedule s WHERE s.type = :type " +
            "AND s.member.id = :memberId " +
            "AND s.isDeleted = false")
    List<Schedule> findByTypeAndMemberId(
            @Param("type") ScheduleType type,
            @Param("memberId") Long memberId
    );

    @Query("SELECT s FROM Schedule s WHERE s.type IN :types " +
            "AND s.datetime BETWEEN :startDateTime AND :endDateTime ")
    List<Schedule> findByDatetimeBetweenAndTypeIn(LocalDateTime startDateTime, LocalDateTime endDateTime, List<ScheduleType> types);

    Optional<Schedule> findByRound(Round round);

}