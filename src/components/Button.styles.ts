import { styled, css } from "styled-components"

export type ButtonVariant = "primary" | "secondary" | "danger" | "success"

interface ButtonPropsContainer {
  variant: ButtonVariant
}

const buttonVariants = {
  primary: "purple",
  secondary: "orange",
  danger: "red",
  success: "green",
}

export const ButtonContainer = styled.button<ButtonPropsContainer>`
  width: 100px;
  height: 40px;
  background-color: ${(props) => props.theme["green-500"]};
  color: ${(props) => props.theme.white};
  border-radius: 8px;
  /* 
  ${(props) => {
    return css`
      background-color: ${buttonVariants[props.variant]};
    `
  }} */
`
