import { Link, useRouteError } from "react-router";

import styles from "./ErrorPage.module.css";

export default function ErrorPage() {
  const error = useRouteError();
  return (
    <>
      <div>{error}</div>
      <Link to="/">Back to home</Link>
    </>
  );
}
