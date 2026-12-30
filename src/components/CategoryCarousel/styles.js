import styled from 'styled-components';

export const Container = styled.div`
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 24px;
`;

export const Title = styled.h2`
  margin-bottom: 20px;
`;

export const CarouselWrapper = styled.div`
  position: relative;
  width: 100%;
`;

export const CategorySlide = styled.div`
  position: relative;
  overflow: hidden;
  min-height: 220px;
  border-radius: 8px;
  background: #dddddd;
`;

export const CategoryImage = styled.img`
  width: 100%;
  height: 220px;
  object-fit: cover;
`;

export const CategoryName = styled.span`
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  padding: 16px;
  background: rgba(0, 0, 0, 0.65);
  color: #ffffff;
  font-size: 18px;
  font-weight: 600;
`;

export const NavigationButton = styled.button`
  position: absolute;
  top: 50%;
  z-index: 10;
  width: 42px;
  height: 42px;
  border: 0;
  border-radius: 50%;
  background: #000000;
  color: #ffffff;
  font-size: 28px;
  line-height: 1;
  transform: translateY(-50%);
`;

export const PreviousButton = styled(NavigationButton)`
  left: -18px;
`;

export const NextButton = styled(NavigationButton)`
  right: -18px;
`;
