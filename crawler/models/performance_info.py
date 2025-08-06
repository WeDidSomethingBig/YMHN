from dataclasses import dataclass, field
from typing import List

@dataclass
class CastingInfo:
    actor: str
    role: str
    priority: int

@dataclass
class SessionCasting:
    datetime: str
    castings: List[CastingInfo] = field(default_factory=list)

@dataclass
class PerformanceInfo:
    title: str
    ticketing_date: str
    open_start_date: str
    open_end_date: str
    info_images: List[str] = field(default_factory=list)
    sessions: List[SessionCasting] = field(default_factory=list)
