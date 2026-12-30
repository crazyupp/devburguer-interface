import { ContainerButton } from './styles';

export function Button({ children, ...props }) {
  console.log();
  return <ContainerButton {...props}>{children}</ContainerButton>;
}
