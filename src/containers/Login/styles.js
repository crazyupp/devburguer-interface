import { styled } from 'styled-components';
import BackgroundLogin from '../../assets/background-login.svg';
import Background from '../../assets/background2.svg';
import { Link as ReactLink } from 'react-router-dom';

export const Container = styled.div`
  display: flex;
  height: 100vh;
  width: 100vw;
`;

export const LeftContainer = styled.div`
  background: url('${BackgroundLogin}');
  background-size: cover;
  background-position: center;

  height: 100%;
  width: 100%;
  max-width: 50%;

  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 80%;
  }
`;

export const RightContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;

  height: 100%;
  width: 100%;
  max-width: 50%;
  background-size: cover;
  background: url('${Background}');
  background-color: #1e1e1e;
  background-size: cover;
  p {
    color: white;
    font-size: 16px;
    font-weight: 800;
    a {
      text-decoration: underline;
    }
  }
`;

export const Title = styled.h2`
  color: white;
  font-family: 'Road Rage', sans-serif;
  font-size: 40px;

  span {
    color: #9758a6;
    font-family: 'Road Rage', sans-serif;
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px;
  width: 100%;
  max-width: 400px;
  align-items: center;
`;
export const InputContainer = styled.div`
  color: white;
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 100%;

  input {
    width: 100%;
    border: none;
    height: 52px;
    padding: 0 16px;
    border-radius: 5px;
  }
  label {
    font-size: 18px;
    color: white;
    font-weight: 600;
  }
  p {
    font-family: 14px;
    line-height: 80%;
    color: #cf3057;
    font-weight: 600;
    height: 10px;
  }
`;
export const Link = styled(ReactLink)`
  text-decoration: underline;
  color: white;
`;
