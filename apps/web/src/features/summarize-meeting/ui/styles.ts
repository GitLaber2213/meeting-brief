import styled from 'styled-components';

export const Label = styled.label`display: block; font-weight: 700; margin-bottom: 10px;`;
export const Text = styled.textarea`
  display: block; width: 100%; min-height: 210px; padding: 16px; resize: vertical;
  color: inherit; background: #fbfcf9; border: 1px solid #aebeb6; border-radius: 12px;
  &[aria-invalid="true"] { border-color: #aa3125; }
`;
export const Meta = styled.div`margin-top: 6px; text-align: right; color: #4a6058; font-size: .85rem;`;
export const Feedback = styled.p`color: #992a20; margin: 10px 0;`;
export const Actions = styled.div`display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-top: 16px;`;
export const Button = styled.button`
  border: 0; padding: 12px 18px; border-radius: 9px; color: white; background: #175441;
  font-weight: 650;
  &:hover:enabled { background: #103f31; }
`;
export const Example = styled.button`
  border: 1px solid #b6c4bd; border-radius: 9px; padding: 11px 15px; color: #174e3d; background: white;
  &:hover:enabled { background: #edf4ee; }
`;
