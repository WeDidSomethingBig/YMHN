package com.ssafy.YMHN.domain.ticket.repository;

import com.ssafy.YMHN.domain.ticket.entity.Ticket;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TicketRepository extends JpaRepository<Ticket, Long> {

}
