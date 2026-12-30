import { Outlet } from "react-router";
import Container from "react-bootstrap/Container";
import Cabecera from "./Cabecera";

export default function Layout() {
  return (
    <>
      <Cabecera />
      <Container as="main">
        <Outlet />
      </Container>
    </>
  );
}
