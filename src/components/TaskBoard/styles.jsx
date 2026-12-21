import styled from 'styled-components'

export const Subtitle = styled.p`
  color: #D2CF9A;
  font-weight: 300;
  font-size: 14px;
  margin: 0;
`
export const Middle = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
`

export const Legend = styled.div`
  margin-top: 24px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 24px;
`
export const LegendIcon = styled.div`
  width: 17px;
  height: 17px;
  flex-shrink: 0;
  background-color: #D2CF9A80;
  -webkit-mask-image: url(/images/svg/filter.svg);
  mask-image: url(/images/svg/filter.svg);
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-position: center;
  -webkit-mask-size: contain;
  mask-repeat: no-repeat;
  mask-position: center;
  mask-size: contain;
`

export const LegendItem = styled.button`
  background: none;
  border: none;
  color: ${p => p.$active ? '#D2CF9A' : '#D2CF9A80'};
  font-family: 'Inter', sans-serif;
  font-size: 11px;
  font-weight: ${p => p.$active ? '600' : '400'};
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0;
  transition: color 0.2s;

  &::before {
    content: '';
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: ${p => p.$dotColor};
  }

  &:hover { color: #D2CF9A; }
`
export const LegendLabel = styled.span`
  color: #D2CF9A80;
  font-size: 11px;
  font-weight: 300;
  letter-spacing: 0.5px;
`