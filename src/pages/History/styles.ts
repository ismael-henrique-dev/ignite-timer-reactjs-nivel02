import styled from "styled-components"

export const HistoryContainer = styled.main`
  display: flex;
  flex: 1;
  padding: 3.5rem;
  flex-direction: column;

  h1 {
    font-size: 1.5rem;
    color: ${(props) => props.theme.white};
  }
`

export const HistoryList = styled.div`
  flex: 1;
  overflow: auto;
  margin-top: 2rem;

  table {
    width: 100%;
    border-collapse: collapse;
    min-width: 600px;

    th {
      background-color: ${(props) => props.theme["grey-600"]};
      color: ${(props) => props.theme.white};
      padding: 1rem;
      text-align: left;
      font-size: 0.875rem;
      line-height: 1.6;

      &:first-child {
        border-top-left-radius: 8px;
        padding: 1.5rem;
      }

      &:last-child {
        border-top-right-radius: 8px;
        padding: 1.5rem;
      }
    }

    td {
      background-color: ${(props) => props.theme["grey-700"]};
      border-top: 4px solid ${(props) => props.theme["grey-800"]};
      padding: 1rem;
      line-height: 1.6;
      font-size: 0.875rem;

      &:first-child {
        width: 50%;
        padding: 1.5rem;
      }

      &:last-child {
        padding: 1.5rem;
      }
    }
  }
`
