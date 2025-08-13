import { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';

const TimePickerModal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 16px;
  padding: 24px;
  width: 320px;
  max-width: 90vw;
`;

const ModalTitle = styled.h3`
  text-align: center;
  margin: 0 0 24px 0;
  font-size: 18px;
  font-weight: 600;
  color: #77513a;
`;

const TimePickerContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 24px 0;
  position: relative;
`;

const PickerColumn = styled.div`
  width: 80px;
  height: 120px;
  overflow: hidden;
  position: relative;
`;

const PickerWheel = styled.div<{ translateY: number }>`
  transform: translateY(${props => props.translateY}px);
  transition: transform 0.3s ease-out;
`;

const PickerItem = styled.div<{ isSelected: boolean }>`
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: ${props => props.isSelected ? '600' : '400'};
  color: ${props => props.isSelected ? '#77513a' : '#8b6852'};
  opacity: ${props => props.isSelected ? '1' : '0.6'};
`;

const Colon = styled.span`
  font-size: 24px;
  font-weight: 600;
  margin: 0 16px;
  color: #77513a;
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 24px;
`;

const Button = styled.button<{ isPrimary?: boolean }>`
  flex: 1;
  padding: 12px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  background: ${props => props.isPrimary ? '#8b6852' : '#F2F2F7'};
  color: ${props => props.isPrimary ? 'white' : '#77513a'};
  
  &:hover {
    opacity: 0.8;
  }
`;

interface CustomTimePickerProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (time: string) => void;
  initialTime?: string;
}

const CustomTimePicker = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  initialTime = '15:30' 
}: CustomTimePickerProps) => {
  const [selectedHour, setSelectedHour] = useState(15);
  const [selectedMinute, setSelectedMinute] = useState(30);
  const [hourTranslateY, setHourTranslateY] = useState(0);
  const [minuteTranslateY, setMinuteTranslateY] = useState(0);
  
  const hourRef = useRef<HTMLDivElement>(null);
  const minuteRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startY = useRef(0);
  const currentTranslateY = useRef(0);

  // 초기값 설정
  useEffect(() => {
    if (initialTime) {
      const [hour, minute] = initialTime.split(':').map(Number);
      setSelectedHour(hour);
      setSelectedMinute(minute);
      
      // 중앙에 오도록 translateY 계산 수정
      // 120px 높이의 컨테이너에서 40px 높이의 아이템이 중앙에 오려면
      // (120 - 40) / 2 = 40px만큼 위로 이동해야 함
      const hourIndex = hours.indexOf(hour);
      const minuteIndex = minutes.indexOf(minute);
      
      setHourTranslateY(-hourIndex * 40 + 40);
      setMinuteTranslateY(-minuteIndex * 40 + 40);
    }
  }, [initialTime]);

  // 시간을 12시간 형식으로 변환
  const formatTime12Hour = (hour: number, minute: number) => {
    const period = hour >= 12 ? '오후' : '오전';
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${period} ${displayHour}시 ${minute}분`;
  };

  // 시간 옵션 생성
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const minutes = Array.from({ length: 12 }, (_, i) => i * 5); // 5분 단위로 변경 (0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55)

  // 드래그 시작
  const handleMouseDown = (e: React.MouseEvent, type: 'hour' | 'minute') => {
    isDragging.current = true;
    startY.current = e.clientY;
    currentTranslateY.current = type === 'hour' ? hourTranslateY : minuteTranslateY;
    
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  // 드래그 중
  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    
    const deltaY = e.clientY - startY.current;
    const newTranslateY = currentTranslateY.current + deltaY;
    
    // 드래그 제한 (40px 단위로 스냅)
    const snappedTranslateY = Math.round(newTranslateY / 40) * 40;
    
    if (hourRef.current?.contains(e.target as Node)) {
      // hour 드래그 제한: 0 ~ (hours.length - 1) * 40 범위
      const maxHourTranslateY = 40; // 최대값 (0시)
      const minHourTranslateY = -(hours.length - 1) * 40 + 40; // 최소값 (23시)
      const clampedHourTranslateY = Math.max(minHourTranslateY, Math.min(maxHourTranslateY, snappedTranslateY));
      setHourTranslateY(clampedHourTranslateY);
    } else if (minuteRef.current?.contains(e.target as Node)) {
      // minute 드래그 제한: 0 ~ (minutes.length - 1) * 40 범위
      const maxMinuteTranslateY = 40; // 최대값 (0분)
      const minMinuteTranslateY = -(minutes.length - 1) * 40 + 40; // 최소값 (55분)
      const clampedMinuteTranslateY = Math.max(minMinuteTranslateY, Math.min(maxMinuteTranslateY, snappedTranslateY));
      setMinuteTranslateY(clampedMinuteTranslateY);
    }
  };

  // 드래그 종료
  const handleMouseUp = () => {
    isDragging.current = false;
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
    
    // 선택된 값 업데이트 및 중앙 정렬
    const hourIndex = Math.abs((hourTranslateY - 40) / 40);
    const minuteIndex = Math.abs((minuteTranslateY - 40) / 40);
    
    const clampedHourIndex = Math.max(0, Math.min(hourIndex, hours.length - 1));
    const clampedMinuteIndex = Math.max(0, Math.min(minuteIndex, minutes.length - 1));
    
    setSelectedHour(hours[clampedHourIndex]);
    setSelectedMinute(minutes[clampedMinuteIndex]);
    
    // 중앙 정렬 유지
    setHourTranslateY(-clampedHourIndex * 40 + 40);
    setMinuteTranslateY(-clampedMinuteIndex * 40 + 40);
  };

  // 터치 이벤트 지원
  const handleTouchStart = (e: React.TouchEvent, type: 'hour' | 'minute') => {
    isDragging.current = true;
    startY.current = e.touches[0].clientY;
    currentTranslateY.current = type === 'hour' ? hourTranslateY : minuteTranslateY;
  };

  const handleTouchMove = (e: React.TouchEvent, type: 'hour' | 'minute') => {
    if (!isDragging.current) return;
    
    const deltaY = e.touches[0].clientY - startY.current;
    const newTranslateY = currentTranslateY.current + deltaY;
    const snappedTranslateY = Math.round(newTranslateY / 40) * 40;
    
    if (type === 'hour') {
      // hour 드래그 제한: 0 ~ (hours.length - 1) * 40 범위
      const maxHourTranslateY = 40; // 최대값 (0시)
      const minHourTranslateY = -(hours.length - 1) * 40 + 40; // 최소값 (23시)
      const clampedHourTranslateY = Math.max(minHourTranslateY, Math.min(maxHourTranslateY, snappedTranslateY));
      setHourTranslateY(clampedHourTranslateY);
    } else {
      // minute 드래그 제한: 0 ~ (minutes.length - 1) * 40 범위
      const maxMinuteTranslateY = 40; // 최대값 (0분)
      const minMinuteTranslateY = -(minutes.length - 1) * 40 + 40; // 최소값 (55분)
      const clampedMinuteTranslateY = Math.max(minMinuteTranslateY, Math.min(maxMinuteTranslateY, snappedTranslateY));
      setMinuteTranslateY(clampedMinuteTranslateY);
    }
  };

  const handleTouchEnd = () => {
    handleMouseUp();
  };

  if (!isOpen) return null;

  return (
    <TimePickerModal onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalTitle>{formatTime12Hour(selectedHour, selectedMinute)}</ModalTitle>
        
        <TimePickerContainer>
          <PickerColumn
            ref={hourRef}
            onMouseDown={(e) => handleMouseDown(e, 'hour')}
            onTouchStart={(e) => handleTouchStart(e, 'hour')}
            onTouchMove={(e) => handleTouchMove(e, 'hour')}
            onTouchEnd={handleTouchEnd}
          >
                         <PickerWheel translateY={hourTranslateY}>
               {hours.map((hour, index) => (
                 <PickerItem key={hour} isSelected={index === Math.abs((hourTranslateY - 40) / 40)}>
                   {hour.toString().padStart(2, '0')}
                 </PickerItem>
               ))}
             </PickerWheel>
          </PickerColumn>
          
          <Colon>:</Colon>
          
          <PickerColumn
            ref={minuteRef}
            onMouseDown={(e) => handleMouseDown(e, 'minute')}
            onTouchStart={(e) => handleTouchStart(e, 'minute')}
            onTouchMove={(e) => handleTouchMove(e, 'minute')}
            onTouchEnd={handleTouchEnd}
          >
                         <PickerWheel translateY={minuteTranslateY}>
               {minutes.map((minute, index) => (
                 <PickerItem key={minute} isSelected={index === Math.abs((minuteTranslateY - 40) / 40)}>
                   {minute.toString().padStart(2, '0')}
                 </PickerItem>
               ))}
             </PickerWheel>
          </PickerColumn>
        </TimePickerContainer>
        
        <ButtonContainer>
          <Button onClick={onClose}>취소</Button>
          <Button 
            isPrimary 
            onClick={() => onConfirm(`${selectedHour.toString().padStart(2, '0')}:${selectedMinute.toString().padStart(2, '0')}`)}
          >
            확인
          </Button>
        </ButtonContainer>
      </ModalContent>
    </TimePickerModal>
  );
};

export default CustomTimePicker;
