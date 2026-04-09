import styled from "styled-components";

const Card = styled.div`
  padding: 20px;
  color: white;
  margin: 10px;
  border-radius: 8px;
  background-color: ${(props) =>
    props.type === "success" ? "green" : "red"};
`;

function StatusCard({ type, message }) {
  return <Card type={type}>{message}</Card>;
}

export default StatusCard;