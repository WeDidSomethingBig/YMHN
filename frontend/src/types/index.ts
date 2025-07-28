// 사용자 관련 타입
export interface User {
  id: number;
  email: string;
  name: string;
  phone: string;
}

// 공연 관련 타입
export interface Performance {
  id: number;
  name: string;
  from_date: string;
  to_date: string;
  place: string;
  runtime: number;
  enterprise: string;
  price: Record<string, number>;
  poster_url?: string;
  genre: string;
  state: '공연예정' | '공연중' | '공연완료' | '오픈런';
  info_images_url?: string[];
}

// 회차 관련 타입
export interface Round {
  id: number;
  performance_id: number;
  round_num: number;
  ticketing_date: string;
  open_from: string;
  open_to: string;
  open_info?: Record<string, any>;
}

// 공연일시 관련 타입
export interface PerformanceSession {
  id: number;
  round_id: number;
  performance_datetime: string;
}

// 캐스트 관련 타입
export interface Cast {
  id: number;
  session_id: number;
  actor: string;
  character_name: string;
}

// 예매처 관련 타입
export interface TicketAgent {
  id: number;
  name: string;
  link?: string;
}

// 티켓 관련 타입
export interface Ticket {
  id: number;
  member_id: number;
  session_id: number;
  seat_info: string;
  ticket_number?: string;
  viewer_name: string;
  viewer_phone_tail?: string;
  discount_type?: string;
  ticket_type: 'PURCHASE' | 'SEND' | 'ACCEPT';
  note?: string;
  ticket_image_url?: string;
}

// 일정 관련 타입
export interface Schedule {
  id: number;
  member_id: number;
  schedule_date: string;
  content: string;
  note?: string;
  type: 'PERFORMANCE' | 'TICKETING' | 'PERSONAL';
  place?: string;
  session_id?: number;
  round_id?: number;
}

// 선호공연 관련 타입
export interface PreferredPerformance {
  member_id: number;
  performance_id: number;
}

// 티켓팅 알림 관련 타입
export interface TicketingAlert {
  member_id: number;
  round_id: number;
  has_ticket: boolean;
}

// 회차별 예매처 관련 타입
export interface RoundTicketAgent {
  round_id: number;
  ticket_agent_id: number;
  link: string;
}

// API 응답 타입
export interface ApiResponse<T> {
  data: T;
  message?: string;
  status: number;
}

// 페이지네이션 타입
export interface PaginationResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  currentPage: number;
  size: number;
}

// 로그인 요청/응답 타입
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

// 회원가입 요청 타입
export interface SignupRequest {
  email: string;
  password: string;
  name: string;
  phone: string;
} 