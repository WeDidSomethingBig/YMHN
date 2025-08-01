package com.ssafy.YMHN.domain.ticket.repository;

import com.ssafy.YMHN.domain.member.entity.Member;
import com.ssafy.YMHN.domain.ticket.entity.Ticket;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TicketRepository extends JpaRepository<Ticket, Long> {

    List<Ticket> findAllByMember(Member member);
}
