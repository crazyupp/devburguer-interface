import styled from 'styled-components';
import BannerHome from '../assets/banner-home.svg';
import Background from '../assets/background2.svg';

export const Banner = styled.div`
  background: url('${BannerHome}');
  background-size: cover;
  background-position: center;
  height: 300px;
  h1 {
    color: #fff;
    text-align: right;
  }
`;

export const Container = styled.section`
  background:
    linear-gradient(rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0.6)),
    url(${Background});
  height: 500px;
`;

export const Content = styled.div``;
