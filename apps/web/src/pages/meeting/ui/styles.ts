import styled from 'styled-components';

export const Layout = styled.main`
  width: min(100% - 32px, 800px); margin: clamp(32px, 8vw, 90px) auto 48px;
`;
export const Header = styled.header`
  border-top: 5px solid #286754; padding-top: 22px; margin-bottom: 28px;
  h1 { font-size: clamp(2.5rem, 8vw, 5rem); line-height: 1; letter-spacing: -.055em; margin: 0 0 14px; }
  p { color: #486157; margin: 0; max-width: 46ch; }
`;
export const Card = styled.div`
  background: white; border: 1px solid #d6dfd8; border-radius: 16px; padding: clamp(16px, 4vw, 30px);
  h2 { margin: 0 0 10px; font-size: 1.35rem; }
  p:last-child { margin-bottom: 0; }
`;
export const Result = styled.div`display: grid; gap: 14px; margin-top: 14px;`;
export const TaskList = styled.ul`
  margin: 0; padding-left: 22px;
  li { padding: 8px 0; overflow-wrap: anywhere; }
  span { display: block; color: #486157; font-size: .92rem; }
`;
