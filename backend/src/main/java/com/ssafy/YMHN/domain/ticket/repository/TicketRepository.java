package com.ssafy.YMHN.domain.ticket.repository;

import com.ssafy.YMHN.domain.member.entity.Member;
import com.ssafy.YMHN.domain.ticket.entity.Ticket;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface TicketRepository extends JpaRepository<Ticket, Long> {
    List<Ticket> findAllByMember(Member member);

    Optional<Ticket> findByIdAndMember(Long id, Member member);
    
    @Query("SELECT t FROM Ticket t WHERE t.session.id = :sessionId " +
           "AND t.member.id = :memberId " +
           "AND t.isDeleted = false")
    List<Ticket> findBySessionIdAndMemberId(
            @Param("sessionId") Long sessionId,
            @Param("memberId") Long memberId
    );
}
